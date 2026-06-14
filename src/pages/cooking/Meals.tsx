import { useEffect, useMemo, useState } from 'react';
import { useData } from '../../context/DataContext';
import { newId } from '../../services';
import {
  clearMealSuggestionCache,
  fetchMealSuggestions,
} from '../../onlineSources';
import type { MealSuggestion } from '../../onlineSources';
import type { Meal } from '../../types';
import {
  AddButton,
  CardGrid,
  Chip,
  DangerButton,
  Divider,
  EmptyState,
  FormRow,
  MutedText,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
  TextInput,
} from '../../styles/shared';
import {
  AddMealCard,
  IngredientChipRow,
  MadeBadge,
  MealActions,
  MealCard,
  MealHeader,
  MissingNote,
  RecipeLink,
  SuggestionError,
  SuggestionThumb,
} from './Meals.styles';

export function Meals() {
  const { data, saveMeal, deleteMeal } = useData();
  const meals = data.cooking.meals;

  const ownedNames = useMemo(
    () => new Set(data.cooking.ingredients.map((i) => i.name.toLowerCase())),
    [data.cooking.ingredients],
  );

  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');

  const [suggestions, setSuggestions] = useState<MealSuggestion[] | null>(null);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [suggestionsError, setSuggestionsError] = useState(false);

  const loadSuggestions = async () => {
    setSuggestionsLoading(true);
    setSuggestionsError(false);
    try {
      setSuggestions(await fetchMealSuggestions());
    } catch {
      setSuggestionsError(true);
    } finally {
      setSuggestionsLoading(false);
    }
  };

  useEffect(() => {
    void loadSuggestions();
  }, []);

  const refreshSuggestions = () => {
    clearMealSuggestionCache();
    void loadSuggestions();
  };

  const addMeal = () => {
    const ingredients = ingredientsText
      .split(',')
      .map((part) => part.trim())
      .filter((part) => part !== '');
    if (name.trim() === '' || ingredients.length === 0) return;
    saveMeal({ id: newId('meal'), name: name.trim(), ingredients, timesMade: 0 });
    setName('');
    setIngredientsText('');
    setFormOpen(false);
  };

  const addSuggestion = (suggestion: MealSuggestion) => {
    saveMeal({
      id: newId('meal'),
      name: suggestion.name,
      ingredients: suggestion.ingredients,
      timesMade: 0,
      sourceUrl: suggestion.sourceUrl,
    });
  };

  const savedNames = useMemo(() => new Set(meals.map((m) => m.name.toLowerCase())), [meals]);

  const missingOf = (ingredients: string[]) =>
    ingredients.filter((ingredient) => !ownedNames.has(ingredient.toLowerCase()));

  const markMade = (meal: Meal) => {
    saveMeal({
      ...meal,
      timesMade: meal.timesMade + 1,
      lastMade: new Date().toISOString().slice(0, 10),
    });
  };

  const canMake = meals.filter((meal) => missingOf(meal.ingredients).length === 0);
  const cannotMake = meals.filter((meal) => missingOf(meal.ingredients).length > 0);

  const renderMeal = (meal: Meal) => {
    const missing = missingOf(meal.ingredients);
    return (
      <MealCard key={meal.id}>
        <MealHeader>
          <h3>{meal.name}</h3>
          {meal.timesMade > 0 && (
            <MadeBadge>
              Made {meal.timesMade}x{meal.lastMade ? ` · last ${meal.lastMade}` : ''}
            </MadeBadge>
          )}
        </MealHeader>
        <IngredientChipRow>
          {meal.ingredients.map((ingredient) => (
            <Chip
              key={ingredient}
              $tone={ownedNames.has(ingredient.toLowerCase()) ? 'success' : 'warning'}
            >
              {ingredient}
            </Chip>
          ))}
        </IngredientChipRow>
        {missing.length > 0 && (
          <MissingNote>You could make this if you bought: {missing.join(', ')}</MissingNote>
        )}
        {meal.sourceUrl && (
          <RecipeLink href={meal.sourceUrl} target="_blank" rel="noopener noreferrer">
            View recipe ↗
          </RecipeLink>
        )}
        <MealActions>
          <SecondaryButton onClick={() => markMade(meal)}>I made this 🍽️</SecondaryButton>
          <DangerButton onClick={() => deleteMeal(meal.id)}>Delete</DangerButton>
        </MealActions>
      </MealCard>
    );
  };

  return (
    <div>
      <SectionTitle>
        Meals
        <AddButton title="Add a meal" onClick={() => setFormOpen((open) => !open)}>
          +
        </AddButton>
      </SectionTitle>

      {formOpen && (
        <AddMealCard>
          <FormRow>
            <TextInput
              placeholder="Meal name (e.g. Chicken curry)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormRow>
          <FormRow>
            <TextInput
              placeholder="Ingredients, comma separated (e.g. Chicken breast, Rice, Curry powder)"
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
              style={{ flex: 1, minWidth: '250px' }}
            />
          </FormRow>
          <FormRow>
            <PrimaryButton onClick={addMeal} disabled={name.trim() === ''}>
              Save meal
            </PrimaryButton>
            <SecondaryButton onClick={() => setFormOpen(false)}>Cancel</SecondaryButton>
          </FormRow>
        </AddMealCard>
      )}

      {meals.length === 0 ? (
        <EmptyState>
          No meals yet — add the dishes you cook, or grab an idea from the suggestions below.
        </EmptyState>
      ) : (
        <>
          <SectionTitle as="h3">You can make these now ✅</SectionTitle>
          {canMake.length === 0 ? (
            <MutedText>
              Nothing fully matches your ingredients yet — check what&apos;s missing below.
            </MutedText>
          ) : (
            <CardGrid>{canMake.map(renderMeal)}</CardGrid>
          )}

          <Divider />

          <SectionTitle as="h3">Missing a few ingredients 🛒</SectionTitle>
          {cannotMake.length === 0 ? (
            <MutedText>You have everything you need for all your meals. Shopping done!</MutedText>
          ) : (
            <CardGrid>{cannotMake.map(renderMeal)}</CardGrid>
          )}
        </>
      )}

      <Divider />

      <FormRow>
        <SectionTitle as="h3" style={{ marginBottom: 0 }}>
          Meal ideas from the web 🌐
        </SectionTitle>
        <SecondaryButton onClick={refreshSuggestions} disabled={suggestionsLoading}>
          {suggestionsLoading ? 'Fetching…' : 'Refresh ideas'}
        </SecondaryButton>
      </FormRow>
      <MutedText>
        Suggestions come from TheMealDB. Add one and we&apos;ll show which ingredients you&apos;re
        missing.
      </MutedText>

      {suggestionsError && (
        <SuggestionError>
          Couldn&apos;t fetch meal ideas — you might be offline. Everything else still works.
        </SuggestionError>
      )}
      {suggestionsLoading && !suggestions && <MutedText>Fetching tasty ideas…</MutedText>}
      {suggestions && (
        <CardGrid>
          {suggestions.map((suggestion) => {
            const missing = missingOf(suggestion.ingredients);
            const alreadySaved = savedNames.has(suggestion.name.toLowerCase());
            return (
              <MealCard key={suggestion.id}>
                {suggestion.thumbnail && (
                  <SuggestionThumb src={suggestion.thumbnail} alt={suggestion.name} loading="lazy" />
                )}
                <MealHeader>
                  <h3>{suggestion.name}</h3>
                </MealHeader>
                <IngredientChipRow>
                  {suggestion.ingredients.slice(0, 8).map((ingredient) => (
                    <Chip
                      key={ingredient}
                      $tone={ownedNames.has(ingredient.toLowerCase()) ? 'success' : 'warning'}
                    >
                      {ingredient}
                    </Chip>
                  ))}
                  {suggestion.ingredients.length > 8 && (
                    <Chip>+{suggestion.ingredients.length - 8} more</Chip>
                  )}
                </IngredientChipRow>
                {missing.length > 0 && (
                  <MissingNote>
                    Missing {missing.length} of {suggestion.ingredients.length} ingredients
                  </MissingNote>
                )}
                <MealActions>
                  {alreadySaved ? (
                    <MutedText style={{ margin: 0 }}>In your meals ✓</MutedText>
                  ) : (
                    <PrimaryButton onClick={() => addSuggestion(suggestion)}>
                      Add to my meals
                    </PrimaryButton>
                  )}
                </MealActions>
              </MealCard>
            );
          })}
        </CardGrid>
      )}
    </div>
  );
}
