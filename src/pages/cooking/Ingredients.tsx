import { useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import { ingredientCategorySchema } from '../../types';
import type { IngredientCategory } from '../../types';
import { INGREDIENT_SUGGESTIONS } from '../../data/presets';
import type { IngredientSuggestion } from '../../data/presets';
import {
  EmptyState,
  FormRow,
  MutedText,
  PrimaryButton,
  SectionTitle,
  Select,
  TextInput,
} from '../../styles/shared';
import {
  CategoryHeading,
  CategorySection,
  ChipRemove,
  IngredientChip,
  IngredientChips,
  QuickAddButton,
  QuickAddRow,
  SuggestDropdown,
  SuggestItem,
  TypeaheadWrapper,
} from './Ingredients.styles';

const CATEGORIES = ingredientCategorySchema.options;

export function Ingredients() {
  const { data, saveIngredient, deleteIngredient } = useData();
  const ingredients = data.cooking.ingredients;

  const [name, setName] = useState('');
  const [category, setCategory] = useState<IngredientCategory>('Veg');
  const [inputFocused, setInputFocused] = useState(false);

  const ownedNames = useMemo(
    () => new Set(ingredients.map((i) => i.name.toLowerCase())),
    [ingredients],
  );

  const add = (ingredientName: string, ingredientCategory: IngredientCategory) => {
    const trimmed = ingredientName.trim();
    if (trimmed === '' || ownedNames.has(trimmed.toLowerCase())) return;
    saveIngredient({ id: newId('ingredient'), name: trimmed, category: ingredientCategory });
    setName('');
  };

  const addTyped = () => {
    // If what they typed matches a preset, use the preset's category.
    const preset = INGREDIENT_SUGGESTIONS.find(
      (s) => s.name.toLowerCase() === name.trim().toLowerCase(),
    );
    add(name, preset?.category ?? category);
  };

  // Typeahead: presets matching what's being typed, not already owned.
  const typeaheadMatches = useMemo(() => {
    const query = name.trim().toLowerCase();
    if (query === '') return [];
    return INGREDIENT_SUGGESTIONS.filter(
      (s) => s.name.toLowerCase().includes(query) && !ownedNames.has(s.name.toLowerCase()),
    ).slice(0, 6);
  }, [name, ownedNames]);

  const quickAddSuggestions = useMemo(
    () => INGREDIENT_SUGGESTIONS.filter((s) => !ownedNames.has(s.name.toLowerCase())),
    [ownedNames],
  );

  const selectSuggestion = (suggestion: IngredientSuggestion) => {
    add(suggestion.name, suggestion.category);
  };

  const grouped = CATEGORIES.map((cat) => ({
    category: cat,
    items: ingredients
      .filter((i) => i.category === cat)
      .sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((group) => group.items.length > 0);

  return (
    <div>
      <SectionTitle>What&apos;s in the kitchen?</SectionTitle>
      <MutedText>
        Add the ingredients you have at home — the Meals tab uses these to work out what you can
        cook.
      </MutedText>

      <FormRow>
        <TypeaheadWrapper>
          <TextInput
            placeholder="e.g. Chicken breast, Paprika, Frozen peas..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            onKeyDown={(e) => e.key === 'Enter' && addTyped()}
          />
          {inputFocused && typeaheadMatches.length > 0 && (
            <SuggestDropdown>
              {typeaheadMatches.map((suggestion) => (
                <SuggestItem key={suggestion.name}>
                  {/* onMouseDown so the click lands before the input blurs */}
                  <button onMouseDown={() => selectSuggestion(suggestion)}>
                    {suggestion.name}
                    <small>{suggestion.category}</small>
                  </button>
                </SuggestItem>
              ))}
            </SuggestDropdown>
          )}
        </TypeaheadWrapper>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value as IngredientCategory)}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>
        <PrimaryButton onClick={addTyped}>Add ingredient</PrimaryButton>
      </FormRow>

      <SectionTitle as="h3">Quick add</SectionTitle>
      <MutedText>One tap for the usual suspects — they file under the right category.</MutedText>
      {quickAddSuggestions.length === 0 ? (
        <MutedText>You&apos;ve added everything on our list already!</MutedText>
      ) : (
        <QuickAddRow>
          {quickAddSuggestions.map((suggestion) => (
            <QuickAddButton
              key={suggestion.name}
              title={suggestion.category}
              onClick={() => selectSuggestion(suggestion)}
            >
              + {suggestion.name}
            </QuickAddButton>
          ))}
        </QuickAddRow>
      )}

      {grouped.length === 0 ? (
        <EmptyState>Your kitchen is empty (at least as far as this app knows).</EmptyState>
      ) : (
        grouped.map((group) => (
          <CategorySection key={group.category}>
            <CategoryHeading>{group.category}</CategoryHeading>
            <IngredientChips>
              {group.items.map((ingredient) => (
                <IngredientChip key={ingredient.id}>
                  {ingredient.name}
                  <ChipRemove title="Remove" onClick={() => deleteIngredient(ingredient.id)}>
                    ✕
                  </ChipRemove>
                </IngredientChip>
              ))}
            </IngredientChips>
          </CategorySection>
        ))
      )}
    </div>
  );
}
