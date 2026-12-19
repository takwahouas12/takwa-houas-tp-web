// Unit data for length and mass.
// The factor tells us how many units fit in one base unit (meter or kilogram).
const unitData = {
    length: [
        { value: 'meter', label: 'Meters (m)', factor: 1 },
        { value: 'kilometer', label: 'Kilometers (km)', factor: 0.001 },
        { value: 'centimeter', label: 'Centimeters (cm)', factor: 100 },
        { value: 'millimeter', label: 'Millimeters (mm)', factor: 1000 },
        { value: 'inch', label: 'Inches (in)', factor: 39.37007874 },
        { value: 'foot', label: 'Feet (ft)', factor: 3.280839895 },
        { value: 'yard', label: 'Yards (yd)', factor: 1.093613298 },
        { value: 'mile', label: 'Miles (mi)', factor: 0.000621371192 },
        { value: 'nauticalMile', label: 'Nautical miles (nmi)', factor: 0.000539956803 }
    ],
    mass: [
        { value: 'kilogram', label: 'Kilograms (kg)', factor: 1 },
        { value: 'gram', label: 'Grams (g)', factor: 1000 },
        { value: 'milligram', label: 'Milligrams (mg)', factor: 1000000 },
        { value: 'pound', label: 'Pounds (lb)', factor: 2.204622622 },
        { value: 'ounce', label: 'Ounces (oz)', factor: 35.27396195 },
        { value: 'stone', label: 'Stones (st)', factor: 0.1574730444 },
        { value: 'tonne', label: 'Metric tonnes (t)', factor: 0.001 }
    ],
    temperature: [
        { value: 'celsius', label: 'Celsius (°C)' },
        { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
        { value: 'kelvin', label: 'Kelvin (K)' }
    ]
};

const categoryTitles = {
    length: 'Length Converter',
    mass: 'Mass Converter',
    temperature: 'Temperature Converter'
};

const form = document.getElementById('converterForm');
const valueInput = document.getElementById('valueInput');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const swapButton = document.getElementById('swapButton');
const result = document.getElementById('result');
const resultMessage = document.getElementById('resultMessage');
const categoryTitle = document.getElementById('categoryTitle');
const categoryButtons = document.querySelectorAll('.category-button');

let currentCategory = 'length';

// Add the units for the selected category to both menus.
function fillUnitMenus(category) {
    const units = unitData[category];

    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';

    units.forEach(function (unit) {
        const fromOption = document.createElement('option');
        fromOption.value = unit.value;
        fromOption.textContent = unit.label;
        fromUnit.appendChild(fromOption);

        const toOption = document.createElement('option');
        toOption.value = unit.value;
        toOption.textContent = unit.label;
        toUnit.appendChild(toOption);
    });

    // Start with different units so the conversion is easy to understand.
    toUnit.selectedIndex = units.length > 1 ? 1 : 0;
}

// Show the selected category and update the unit menus.
function changeCategory(category) {
    currentCategory = category;
    categoryTitle.textContent = categoryTitles[category];

    categoryButtons.forEach(function (button) {
        const isActive = button.dataset.category === category;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    fillUnitMenus(category);
    convertValue();
}

// Convert a value into the base unit (meters, kilograms or Celsius).
function convertToBase(value, unit, category) {
    if (category === 'temperature') {
        if (unit === 'celsius') return value;
        if (unit === 'fahrenheit') return (value - 32) * 5 / 9;
        return value - 273.15;
    }

    const selectedUnit = unitData[category].find(function (item) {
        return item.value === unit;
    });

    return value / selectedUnit.factor;
}

// Convert a value from the base unit into the selected unit.
function convertFromBase(value, unit, category) {
    if (category === 'temperature') {
        if (unit === 'celsius') return value;
        if (unit === 'fahrenheit') return value * 9 / 5 + 32;
        return value + 273.15;
    }

    const selectedUnit = unitData[category].find(function (item) {
        return item.value === unit;
    });

    return value * selectedUnit.factor;
}

// Display an error or information message under the result.
function showMessage(message, isError) {
    resultMessage.textContent = message;
    resultMessage.classList.toggle('error', isError);
}

// Convert the entered value and display a rounded result.
function convertValue() {
    const rawValue = valueInput.value.trim();

    if (rawValue === '') {
        result.textContent = '—';
        showMessage('Enter a value to see the result.', false);
        return;
    }

    const number = Number(rawValue);

    if (!Number.isFinite(number)) {
        result.textContent = '—';
        showMessage('Please enter a valid number.', true);
        return;
    }

    // Kelvin cannot be below absolute zero.
    if (currentCategory === 'temperature') {
        const limits = {
            celsius: -273.15,
            fahrenheit: -459.67,
            kelvin: 0
        };

        if (number < limits[fromUnit.value]) {
            result.textContent = '—';
            showMessage('The value is below absolute zero.', true);
            return;
        }
    }

    const baseValue = convertToBase(number, fromUnit.value, currentCategory);
    const convertedValue = convertFromBase(baseValue, toUnit.value, currentCategory);

    if (!Number.isFinite(convertedValue)) {
        result.textContent = '—';
        showMessage('This value cannot be converted.', true);
        return;
    }

    const roundedValue = Number(convertedValue.toFixed(4));
    const formattedValue = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 4
    }).format(roundedValue);

    const targetUnit = unitData[currentCategory].find(function (item) {
        return item.value === toUnit.value;
    });

    result.textContent = formattedValue;
    showMessage('Result in ' + targetUnit.label + '.', false);
}

// Change category when one of the category buttons is clicked.
categoryButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        changeCategory(button.dataset.category);
    });
});

// Calculate when the value or one of the units changes.
valueInput.addEventListener('input', convertValue);
fromUnit.addEventListener('change', convertValue);
toUnit.addEventListener('change', convertValue);

// Swap the selected units and calculate again.
swapButton.addEventListener('click', function () {
    const oldFromUnit = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = oldFromUnit;
    convertValue();
});

// The Convert button submits the form.
form.addEventListener('submit', function (event) {
    event.preventDefault();
    convertValue();
});

// Set up the first category when the page opens.
fillUnitMenus(currentCategory);
