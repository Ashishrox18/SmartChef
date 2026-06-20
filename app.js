/**
 * Smart Cooking Planner - Core Application Script
 * Orchestrates form validation, recipe selection, tag inputs, and dynamic UI rendering.
 */

class SmartCookingPlanner {
  constructor() {
    // Check database load
    if (!window.PlannerDb) {
      console.error('PlannerDb database not found! Please check recipes.js inclusion.');
      return;
    }

    this.db = window.PlannerDb;
    
    // Application State
    this.state = {
      peopleCount: 2,
      budget: 0,
      currency: 'USD',
      diet: 'veg',
      time: 15,
      availableIngredients: [],
      mealPlan: {
        breakfast: null,
        lunch: null,
        dinner: null
      },
      checkedIngredients: new Set(), // Set of ingredient key identifiers representing owned/in-stock items
      theme: 'light'
    };

    // DOM Cache
    this.dom = {
      form: document.getElementById('planner-form'),
      peopleInput: document.getElementById('people-input'),
      peopleDec: document.getElementById('people-dec'),
      peopleInc: document.getElementById('people-inc'),
      budgetInput: document.getElementById('budget-input'),
      currencySelect: document.getElementById('currency-select'),
      ingredientInput: document.getElementById('ingredient-input'),
      ingredientTags: document.getElementById('ingredient-tags'),
      themeToggle: document.getElementById('theme-toggle'),
      
      // Validation Errors
      errorPeople: document.getElementById('error-people'),
      errorBudget: document.getElementById('error-budget'),

      // Section Views
      placeholder: document.getElementById('results-placeholder'),
      loading: document.getElementById('results-loading'),
      error: document.getElementById('results-error'),
      dashboard: document.getElementById('results-dashboard'),
      
      loadingMsg: document.getElementById('loading-msg'),
      errorMsg: document.getElementById('error-msg-content'),
      btnErrorReset: document.getElementById('btn-error-reset'),

      // Tabs
      tabButtons: document.querySelectorAll('.tab-button'),
      tabPanels: document.querySelectorAll('.tab-panel'),

      // Meal Plan Display
      portionCounts: document.querySelectorAll('.portion-count'),
      bName: document.getElementById('b-name'),
      bTime: document.getElementById('b-time'),
      bIngredients: document.getElementById('b-ingredients'),
      bSteps: document.getElementById('b-steps'),

      lName: document.getElementById('l-name'),
      lTime: document.getElementById('l-time'),
      lIngredients: document.getElementById('l-ingredients'),
      lSteps: document.getElementById('l-steps'),

      dName: document.getElementById('d-name'),
      dTime: document.getElementById('d-time'),
      dIngredients: document.getElementById('d-ingredients'),
      dSteps: document.getElementById('d-steps'),

      // Grocery & Substitutions
      groceryContainer: document.getElementById('grocery-list-container'),
      btnUncheckAll: document.getElementById('btn-uncheck-all'),
      substitutionsContainer: document.getElementById('substitutions-container'),

      // Budget Breakdown
      budgetRadialBar: document.getElementById('budget-radial-bar'),
      budgetPercentageText: document.getElementById('budget-percentage-text'),
      budgetStatusBadge: document.getElementById('budget-status-badge'),
      budgetStatusLabel: document.getElementById('budget-status-label'),
      budgetTotalCost: document.getElementById('budget-total-cost'),
      budgetSavings: document.getElementById('budget-savings'),
      budgetNetCost: document.getElementById('budget-net-cost'),
      budgetTarget: document.getElementById('budget-target'),
      budgetBalance: document.getElementById('budget-balance'),
      budgetBalanceRow: document.getElementById('budget-balance-row'),
      budgetTips: document.getElementById('budget-tips')
    };

    this.init();
  }

  init() {
    this.setupTheme();
    this.setupEventListeners();
    this.setupIngredientInput();
  }

  // --- Theme Controller ---
  setupTheme() {
    const savedTheme = localStorage.getItem('cooking-planner-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else if (prefersDark) {
      this.setTheme('dark');
    } else {
      this.setTheme('light');
    }
  }

  setTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cooking-planner-theme', theme);
    
    const sunIcon = this.dom.themeToggle.querySelector('.sun-icon');
    const moonIcon = this.dom.themeToggle.querySelector('.moon-icon');

    if (theme === 'dark') {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    } else {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    }
  }

  // --- Event Listeners Setup ---
  setupEventListeners() {
    // Theme Toggle click
    this.dom.themeToggle.addEventListener('click', () => {
      const nextTheme = this.state.theme === 'light' ? 'dark' : 'light';
      this.setTheme(nextTheme);
    });

    // Stepper Handlers
    this.dom.peopleDec.addEventListener('click', () => this.adjustPeopleCount(-1));
    this.dom.peopleInc.addEventListener('click', () => this.adjustPeopleCount(1));
    this.dom.peopleInput.addEventListener('change', (e) => {
      let val = parseInt(e.target.value, 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > 20) val = 20;
      this.state.peopleCount = val;
      this.dom.peopleInput.value = val;
      this.dom.peopleInput.setAttribute('aria-valuenow', val);
      if (this.state.mealPlan.breakfast) {
        this.updateScalesAndCalculations();
      }
    });

    // Budget Input Handlers
    this.dom.budgetInput.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.state.budget = isNaN(val) ? 0 : val;
      this.dom.errorBudget.textContent = '';
      if (this.state.mealPlan.breakfast) {
        this.updateBudgetSummary();
      }
    });

    // Currency Dropdown change
    this.dom.currencySelect.addEventListener('change', (e) => {
      this.state.currency = e.target.value;
      if (this.state.mealPlan.breakfast) {
        this.updateScalesAndCalculations();
      }
    });

    // Form Submit
    this.dom.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Error Reset button
    this.dom.btnErrorReset.addEventListener('click', () => {
      this.showSection('placeholder');
      this.dom.form.reset();
      this.state.peopleCount = 2;
      this.state.budget = 0;
      this.state.availableIngredients = [];
      this.state.checkedIngredients.clear();
      this.dom.ingredientTags.innerHTML = '';
      this.dom.peopleInput.value = 2;
      this.dom.peopleInput.setAttribute('aria-valuenow', 2);
    });

    // Dashboard Tabs
    this.dom.tabButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetTab = e.currentTarget.getAttribute('data-tab');
        this.switchTab(targetTab);
      });
    });

    // Reset Checked Items
    this.dom.btnUncheckAll.addEventListener('click', () => {
      this.state.checkedIngredients.clear();
      const checkboxes = this.dom.groceryContainer.querySelectorAll('input[type="checkbox"]');
      checkboxes.forEach(cb => {
        cb.checked = false;
      });
      this.updateBudgetSummary();
    });
  }

  // --- Stepper Controls ---
  adjustPeopleCount(delta) {
    let current = parseInt(this.dom.peopleInput.value, 10);
    if (isNaN(current)) current = 2;
    let next = current + delta;
    if (next < 1) next = 1;
    if (next > 20) next = 20;
    
    this.state.peopleCount = next;
    this.dom.peopleInput.value = next;
    this.dom.peopleInput.setAttribute('aria-valuenow', next);
    
    // Clear validation error if any
    this.dom.errorPeople.textContent = '';
    
    if (this.state.mealPlan.breakfast) {
      this.updateScalesAndCalculations();
    }
  }

  // --- Ingredient Tags System ---
  setupIngredientInput() {
    const input = this.dom.ingredientInput;
    const addTag = (text) => {
      const trimmed = text.trim().toLowerCase();
      if (!trimmed) return;
      
      // Avoid duplicate tags
      if (this.state.availableIngredients.includes(trimmed)) {
        input.value = '';
        return;
      }
      
      this.state.availableIngredients.push(trimmed);
      this.renderTags();
      input.value = '';

      // If active plan, recalculate matching cost savings
      if (this.state.mealPlan.breakfast) {
        this.syncGroceryOwnedChecks();
        this.updateBudgetSummary();
      }
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTag(input.value);
      } else if (e.key === ',') {
        e.preventDefault();
        addTag(input.value);
      }
    });

    input.addEventListener('blur', () => {
      addTag(input.value);
    });
  }

  renderTags() {
    this.dom.ingredientTags.innerHTML = '';
    this.state.availableIngredients.forEach((ingredient, index) => {
      const tag = document.createElement('span');
      tag.className = 'ingredient-tag';
      tag.innerHTML = `
        <span>${this.capitalize(ingredient)}</span>
        <button type="button" class="btn-tag-remove" aria-label="Remove ${ingredient}">&times;</button>
      `;
      
      tag.querySelector('.btn-tag-remove').addEventListener('click', () => {
        this.state.availableIngredients.splice(index, 1);
        this.renderTags();
        if (this.state.mealPlan.breakfast) {
          this.syncGroceryOwnedChecks();
          this.updateBudgetSummary();
        }
      });
      
      this.dom.ingredientTags.appendChild(tag);
    });
  }

  // --- Form Submit & Validation ---
  validateForm() {
    let isValid = true;

    // Validate People Count
    const people = parseInt(this.dom.peopleInput.value, 10);
    if (isNaN(people) || people < 1) {
      this.dom.errorPeople.textContent = 'Please enter at least 1 person.';
      isValid = false;
    } else if (people > 20) {
      this.dom.errorPeople.textContent = 'Maximum number of people is 20.';
      isValid = false;
    } else {
      this.dom.errorPeople.textContent = '';
    }

    // Validate Budget Target
    const budget = parseFloat(this.dom.budgetInput.value);
    if (isNaN(budget) || budget <= 0) {
      this.dom.errorBudget.textContent = 'Please enter a valid budget greater than 0.';
      isValid = false;
    } else {
      this.dom.errorBudget.textContent = '';
    }

    return isValid;
  }

  handleFormSubmit() {
    if (!this.validateForm()) {
      return;
    }

    // Update State from DOM
    this.state.peopleCount = parseInt(this.dom.peopleInput.value, 10);
    this.state.budget = parseFloat(this.dom.budgetInput.value);
    this.state.currency = this.dom.currencySelect.value;
    
    const checkedDiet = this.dom.form.querySelector('input[name="diet"]:checked');
    this.state.diet = checkedDiet ? checkedDiet.value : 'veg';
    
    const checkedTime = this.dom.form.querySelector('input[name="time"]:checked');
    this.state.time = checkedTime ? parseInt(checkedTime.value, 10) : 15;

    // Show Loading Panel
    this.showSection('loading');
    this.state.checkedIngredients.clear();

    // Trigger simulation timer
    const loadingPhrases = [
      'Chopping fresh vegetables...',
      'Simmering savory broths...',
      'Scaling meal ingredient costs...',
      'Cross-checking budget targets...',
      'Plating gourmet recipes...'
    ];
    let phraseIdx = 0;
    
    const intervalId = setInterval(() => {
      phraseIdx = (phraseIdx + 1) % loadingPhrases.length;
      this.dom.loadingMsg.textContent = loadingPhrases[phraseIdx];
    }, 600);

    setTimeout(() => {
      clearInterval(intervalId);
      this.generateMealPlan();
    }, 1800);
  }

  // --- Recipe Scoring & Matching Algorithm ---
  generateMealPlan() {
    const { diet, time, availableIngredients } = this.state;
    
    // Filter recipes by Diet Suitability
    let filteredByDiet = this.db.RECIPES.filter(recipe => {
      if (diet === 'non-veg') return true; // Non-veg can eat anything
      if (diet === 'veg') {
        return recipe.diets.includes('veg') || recipe.diets.includes('vegan') || recipe.diets.includes('jain');
      }
      if (diet === 'vegan') {
        return recipe.diets.includes('vegan');
      }
      if (diet === 'jain') {
        return recipe.diets.includes('jain');
      }
      return false;
    });

    // Filter by Time constraints
    let filteredByTimeAndDiet = filteredByDiet.filter(recipe => recipe.prepTime <= time);

    if (filteredByTimeAndDiet.length === 0) {
      this.showGenerationError('No recipes match your dietary restrictions and time constraints. Try selecting a longer cooking time!');
      return;
    }

    // Separate meals
    const breakfasts = filteredByTimeAndDiet.filter(r => r.mealType === 'breakfast');
    const lunches = filteredByTimeAndDiet.filter(r => r.mealType === 'lunch');
    const dinners = filteredByTimeAndDiet.filter(r => r.mealType === 'dinner');

    if (breakfasts.length === 0 || lunches.length === 0 || dinners.length === 0) {
      this.showGenerationError(`Missing recipes for complete day coverage. (Breakfasts: ${breakfasts.length}, Lunches: ${lunches.length}, Dinners: ${dinners.length}). Try increasing your available cooking time!`);
      return;
    }

    // Score helper: count matching available ingredients
    const scoreRecipe = (recipe) => {
      let score = 0;
      recipe.ingredients.forEach(ing => {
        if (availableIngredients.includes(ing.name.toLowerCase())) {
          score += 2; // High weight for exact matches
        }
      });
      return score;
    };

    // Sort by match score in descending order
    const chooseBestMeal = (mealList) => {
      const scored = mealList.map(recipe => ({ recipe, score: scoreRecipe(recipe) }));
      scored.sort((a, b) => b.score - a.score);
      return scored[0].recipe;
    };

    // Assign Chosen Recipes to State
    this.state.mealPlan.breakfast = chooseBestMeal(breakfasts);
    this.state.mealPlan.lunch = chooseBestMeal(lunches);
    this.state.mealPlan.dinner = chooseBestMeal(dinners);

    // Synchronize tags with checklist owned items
    this.syncGroceryOwnedChecks();

    // Render Dashboard Panels
    this.renderMealPlanPanel();
    this.renderGroceryAndSubstitutionsPanel();
    this.updateScalesAndCalculations();

    // Switch view to results dashboard
    this.showSection('dashboard');
    this.switchTab('meals');
  }

  // Set checkbox checked status for ingredients that match user's available ingredients tags
  syncGroceryOwnedChecks() {
    const list = this.getConsolidatedGroceries();
    list.forEach(item => {
      const matchesOwned = this.state.availableIngredients.includes(item.name.toLowerCase());
      if (matchesOwned) {
        this.state.checkedIngredients.add(item.name.toLowerCase());
      } else {
        // Only delete from checked list if it was checked because of tags (not if manually checked)
        // Wait, to keep it simple: tags override manual state when plan changes.
      }
    });
  }

  // --- Rendering Functions ---
  renderMealPlanPanel() {
    const b = this.state.mealPlan.breakfast;
    const l = this.state.mealPlan.lunch;
    const d = this.state.mealPlan.dinner;

    // Breakfast
    this.dom.bName.textContent = b.name;
    this.dom.bTime.textContent = `${b.prepTime} mins`;
    this.renderRecipeList(this.dom.bIngredients, b.ingredients, true);
    this.renderRecipeSteps(this.dom.bSteps, b.instructions);

    // Lunch
    this.dom.lName.textContent = l.name;
    this.dom.lTime.textContent = `${l.prepTime} mins`;
    this.renderRecipeList(this.dom.lIngredients, l.ingredients, true);
    this.renderRecipeSteps(this.dom.lSteps, l.instructions);

    // Dinner
    this.dom.dName.textContent = d.name;
    this.dom.dTime.textContent = `${d.prepTime} mins`;
    this.renderRecipeList(this.dom.dIngredients, d.ingredients, true);
    this.renderRecipeSteps(this.dom.dSteps, d.instructions);
  }

  renderRecipeList(container, ingredients, isScaled = true) {
    container.innerHTML = '';
    const multiplier = isScaled ? this.state.peopleCount : 1;
    const rate = this.db.CURRENCIES[this.state.currency].rate;
    const symbol = this.db.CURRENCIES[this.state.currency].symbol;

    ingredients.forEach(ing => {
      const quantity = (ing.quantity * multiplier);
      const roundedQty = Math.round(quantity * 100) / 100;
      const convertedCost = ing.pricePerUnit * multiplier * rate;
      
      const li = document.createElement('li');
      li.innerHTML = `
        <span><strong>${roundedQty} ${ing.unit}</strong> ${ing.name}</span>
        <span class="grocery-item-price" style="margin-left:auto; font-size:0.75rem;">(${symbol}${convertedCost.toFixed(2)})</span>
      `;
      container.appendChild(li);
    });
  }

  renderRecipeSteps(container, steps) {
    container.innerHTML = '';
    steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      container.appendChild(li);
    });
  }

  getConsolidatedGroceries() {
    const list = {};
    const meals = [this.state.mealPlan.breakfast, this.state.mealPlan.lunch, this.state.mealPlan.dinner];
    
    meals.forEach(meal => {
      if (!meal) return;
      meal.ingredients.forEach(ing => {
        const key = ing.name.toLowerCase();
        if (list[key]) {
          list[key].quantity += ing.quantity;
          list[key].totalBaseCost += ing.pricePerUnit;
        } else {
          list[key] = {
            name: ing.name,
            unit: ing.unit,
            category: ing.category,
            quantity: ing.quantity,
            totalBaseCost: ing.pricePerUnit
          };
        }
      });
    });

    return Object.values(list);
  }

  renderGroceryAndSubstitutionsPanel() {
    const consolidated = this.getConsolidatedGroceries();
    const rate = this.db.CURRENCIES[this.state.currency].rate;
    const symbol = this.db.CURRENCIES[this.state.currency].symbol;
    
    // Group by category
    const categories = {};
    consolidated.forEach(item => {
      const cat = item.category || 'Pantry';
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(item);
    });

    // Populate Grocery List Markup
    this.dom.groceryContainer.innerHTML = '';
    
    for (const [catName, items] of Object.entries(categories)) {
      const section = document.createElement('section');
      section.className = 'grocery-category-section';
      section.innerHTML = `<h4>${catName}</h4>`;
      
      const listDiv = document.createElement('div');
      listDiv.className = 'grocery-items-list';

      items.forEach(item => {
        const key = item.name.toLowerCase();
        const scaledQty = Math.round((item.quantity * this.state.peopleCount) * 100) / 100;
        const finalCost = item.totalBaseCost * this.state.peopleCount * rate;
        
        const isOwned = this.state.availableIngredients.includes(key);
        const isChecked = this.state.checkedIngredients.has(key);
        
        const itemLabel = document.createElement('label');
        itemLabel.className = 'grocery-checkbox-label';
        itemLabel.setAttribute('for', `grocery-${key.replace(/\s+/g, '-')}`);
        
        itemLabel.innerHTML = `
          <input type="checkbox" id="grocery-${key.replace(/\s+/g, '-')}" ${isChecked ? 'checked' : ''}>
          <div class="grocery-item-info">
            <span>
              <strong>${scaledQty} ${item.unit}</strong> ${item.name}
              ${isOwned ? '<span class="owned-badge">Owned Tag</span>' : ''}
            </span>
            <span class="grocery-item-price">${symbol}${finalCost.toFixed(2)}</span>
          </div>
        `;

        // Listen for checking
        itemLabel.querySelector('input').addEventListener('change', (e) => {
          if (e.target.checked) {
            this.state.checkedIngredients.add(key);
          } else {
            this.state.checkedIngredients.delete(key);
          }
          this.updateBudgetSummary();
        });

        listDiv.appendChild(itemLabel);
      });
      
      section.appendChild(listDiv);
      this.dom.groceryContainer.appendChild(section);
    }

    // Populate Substitutions Panel
    this.dom.substitutionsContainer.innerHTML = '';
    let matchesCount = 0;

    consolidated.forEach(item => {
      const key = item.name.toLowerCase();
      
      // Check database substitutions
      for (const [subKey, alternates] of Object.entries(this.db.SUBSTITUTIONS)) {
        if (subKey.toLowerCase() === key) {
          alternates.forEach(alt => {
            matchesCount++;
            
            const isDietSpecific = (this.state.diet === 'vegan' && alt.note.toLowerCase().includes('vegan')) ||
                                   (this.state.diet === 'jain' && alt.note.toLowerCase().includes('jain'));

            const li = document.createElement('li');
            li.className = `substitution-item ${isDietSpecific ? 'highlighted-sub' : ''}`;
            li.innerHTML = `
              <div class="sub-header-line">
                <span>🔄 Replace <strong>${item.name}</strong> with <strong>${alt.replaceWith}</strong></span>
              </div>
              <div class="sub-note">${alt.note}</div>
            `;
            this.dom.substitutionsContainer.appendChild(li);
          });
        }
      }
    });

    if (matchesCount === 0) {
      this.dom.substitutionsContainer.innerHTML = `
        <li style="font-size:0.85rem; color:var(--text-muted); text-align:center; padding: 20px;">
          No standard substitutions needed for this menu.
        </li>
      `;
    }
  }

  updateScalesAndCalculations() {
    // Portions text updates
    this.dom.portionCounts.forEach(el => {
      el.textContent = this.state.peopleCount;
    });

    // Re-render components to scale quantities & currencies
    this.renderMealPlanPanel();
    this.renderGroceryAndSubstitutionsPanel();
    
    // Update financials
    this.updateBudgetSummary();
  }

  updateBudgetSummary() {
    const rate = this.db.CURRENCIES[this.state.currency].rate;
    const symbol = this.db.CURRENCIES[this.state.currency].symbol;
    const consolidated = this.getConsolidatedGroceries();

    let totalBaseCost = 0;
    let savingsBaseCost = 0;

    consolidated.forEach(item => {
      const key = item.name.toLowerCase();
      const itemCost = item.totalBaseCost * this.state.peopleCount;
      totalBaseCost += itemCost;
      
      if (this.state.checkedIngredients.has(key)) {
        savingsBaseCost += itemCost;
      }
    });

    // Convert costs based on currency selections
    const totalCost = totalBaseCost * rate;
    const savings = savingsBaseCost * rate;
    const netCost = totalCost - savings;
    const targetBudget = this.state.budget; // In user's localized units
    const balance = targetBudget - netCost;

    // Percentage of budget used
    const percentage = targetBudget > 0 ? Math.min(Math.round((netCost / targetBudget) * 100), 200) : 0;

    // Render text fields
    this.dom.budgetTotalCost.textContent = `${symbol}${totalCost.toFixed(2)}`;
    this.dom.budgetSavings.textContent = `-${symbol}${savings.toFixed(2)}`;
    this.dom.budgetNetCost.innerHTML = `<strong>${symbol}${netCost.toFixed(2)}</strong>`;
    this.dom.budgetTarget.textContent = `${symbol}${targetBudget.toFixed(2)}`;
    this.dom.budgetBalance.innerHTML = `<strong>${symbol}${Math.abs(balance).toFixed(2)}</strong>`;

    this.dom.budgetPercentageText.textContent = `${percentage}%`;

    // Radial progress stroke-dashoffset math
    // Radius = 40, Circumference = 2 * pi * r = 251.2
    const circumference = 251.2;
    const strokeDashoffset = circumference - Math.min((percentage / 100) * circumference, circumference);
    this.dom.budgetRadialBar.style.strokeDashoffset = strokeDashoffset;

    // Update Status Indicators & Tips
    const badge = this.dom.budgetStatusBadge;
    const label = this.dom.budgetStatusLabel;
    const balanceRow = this.dom.budgetBalanceRow;

    badge.className = 'budget-status-alert';
    this.dom.budgetTips.className = 'budget-tips-container';

    // Color progress ring dynamically based on health
    if (netCost <= targetBudget) {
      // Safe zone
      const ratio = targetBudget > 0 ? (netCost / targetBudget) : 0;
      if (ratio > 0.85) {
        badge.classList.add('close');
        label.textContent = 'Close to Budget';
        this.dom.budgetRadialBar.style.stroke = 'var(--warning-color)';
      } else {
        badge.classList.add('within');
        label.textContent = 'Within Budget';
        this.dom.budgetRadialBar.style.stroke = 'var(--primary-color)';
      }
      
      balanceRow.className = 'status-summary-row text-success';
      this.dom.budgetBalance.style.color = 'var(--success-color)';

      this.dom.budgetTips.classList.add('tip-within');
      this.dom.budgetTips.innerHTML = `
        <span class="tip-icon-bulb">💡</span>
        <div class="tip-content-text">
          <strong>Smart Budget Advice</strong>
          You have saved <strong>${symbol}${balance.toFixed(2)}</strong>. You can expand your plan by adding side dishes or investing in high-quality organic ingredients!
        </div>
      `;
    } else {
      // Danger zone
      badge.classList.add('exceeded');
      label.textContent = 'Budget Exceeded';
      this.dom.budgetRadialBar.style.stroke = 'var(--danger-color)';

      balanceRow.className = 'status-summary-row text-danger';
      this.dom.budgetBalance.style.color = 'var(--danger-color)';
      this.dom.budgetBalance.innerHTML = `<strong>-${symbol}${Math.abs(balance).toFixed(2)}</strong>`;

      this.dom.budgetTips.classList.add('tip-exceeded');
      this.dom.budgetTips.innerHTML = `
        <span class="tip-icon-bulb">⚠️</span>
        <div class="tip-content-text">
          <strong>Budget Overflow Tips</strong>
          Your cost exceeds budget by <strong>${symbol}${Math.abs(balance).toFixed(2)}</strong>. 
          To save:
          <ul style="margin: 6px 0 0 16px; font-size:0.75rem;">
            <li>Check off ingredients you already have in stock on the Grocery list.</li>
            <li>Switch to a vegetarian or vegan diet to remove meat costs.</li>
            <li>Add available ingredients to skip buying them.</li>
          </ul>
        </div>
      `;
    }
  }

  // --- Views Controller ---
  showSection(activeSection) {
    // Hide all
    this.dom.placeholder.style.display = 'none';
    this.dom.loading.style.display = 'none';
    this.dom.error.style.display = 'none';
    this.dom.dashboard.style.display = 'none';

    // Show active
    if (activeSection === 'placeholder') this.dom.placeholder.style.display = 'flex';
    if (activeSection === 'loading') this.dom.loading.style.display = 'flex';
    if (activeSection === 'error') this.dom.error.style.display = 'flex';
    if (activeSection === 'dashboard') this.dom.dashboard.style.display = 'block';
  }

  showGenerationError(msg) {
    this.dom.errorMsg.textContent = msg;
    this.showSection('error');
  }

  switchTab(tabId) {
    this.dom.tabButtons.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    this.dom.tabPanels.forEach(panel => {
      if (panel.getAttribute('id') === `tab-${tabId}`) {
        panel.style.display = 'block';
        panel.classList.add('active');
      } else {
        panel.style.display = 'none';
        panel.classList.remove('active');
      }
    });
  }

  // --- Helpers ---
  capitalize(str) {
    return str.split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
}

// Instantiate App on DOM load
document.addEventListener('DOMContentLoaded', () => {
  window.CookingPlanner = new SmartCookingPlanner();
});
