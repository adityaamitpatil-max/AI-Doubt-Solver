/**
 * Mock database for AI Doubt Solver.
 * Provides instant educational responses for common student doubts.
 */
const mockData = {
  "quadratic equation": {
    "title": "Quadratic Equation",
    "subject": "Mathematics",
    "explanation": "A quadratic equation is a second-degree polynomial equation in a single variable. The standard form is ax² + bx + c = 0, where x represents the variable, and a, b, and c are constants with a ≠ 0. The solutions to a quadratic equation are known as its roots. These roots represent the points where the graph of the equation (a parabola) crosses the x-axis. Roots can be found using several methods: factoring, completing the square, graphing, or applying the quadratic formula: x = (-b ± √(b² - 4ac)) / 2a. The expression under the radical, b² - 4ac, is called the discriminant (D). The value of D determines the nature of the roots: real and distinct (D > 0), real and equal (D = 0), or complex/imaginary (D < 0).",
    "simplifiedExplanation": "Imagine a math puzzle where the main character is a variable multiplied by itself (like x squared, or x × x). We write it as ax² + bx + c = 0. The term 'quadratic' comes from 'quadrus' which means square, because of the x². Unlike a simple equation that has only one answer, a quadratic equation usually gives you two answers! On a graph, it draws a nice, symmetrical curve that looks like a smiley face or a frown (called a parabola).",
    "example": "When a basketball player shoots a ball, the path of the ball forms a curve. To calculate exactly when the ball will hit the rim or the ground, we use a quadratic equation! Gravity pulls the ball down over time squared (t²), which creates the curved trajectory modeled by the equation h(t) = -16t² + vt + s.",
    "simplifiedExample": "Think about tossing a paper airplane. It flies up, curves, and then lands on the floor. If we want to find out the exact second the plane lands, we can write an equation. Because gravity pulls the plane down in a curve, that math problem is a quadratic equation!",
    "keyPoints": [
      "Standard representation is ax² + bx + c = 0, where a ≠ 0.",
      "The highest exponent (degree) of the variable is exactly 2.",
      "Solving the equation yields two roots (real or complex).",
      "The quadratic formula x = (-b ± √(b² - 4ac)) / 2a works for any quadratic equation.",
      "The discriminant (b² - 4ac) determines whether the solutions are real, equal, or imaginary."
    ],
    "simplifiedKeyPoints": [
      "It must have a variable raised to the power of 2 (like x²).",
      "It usually gives you two answers because of the 'squared' power.",
      "It makes a beautiful U-shaped curve on a graph called a parabola.",
      "The standard recipe is ax² + bx + c = 0.",
      "A special formula helps you find the answers easily."
    ],
    "practiceQuestion": {
      "question": "What is the discriminant of the quadratic equation x² - 5x + 6 = 0, and what does it tell us about the roots?",
      "options": [
        "D = 1; the roots are real and distinct.",
        "D = -1; the roots are imaginary.",
        "D = 0; the roots are real and equal.",
        "D = 49; the roots are real and distinct."
      ],
      "correctAnswerIndex": 0,
      "explanation": "Here, a = 1, b = -5, and c = 6. The discriminant formula is D = b² - 4ac. Pluggings in: D = (-5)² - 4(1)(6) = 25 - 24 = 1. Since D > 0, the roots are real and distinct (they are x = 2 and x = 3)."
    },
    "quiz": [
      {
        "question": "Which of the following is the correct standard form of a quadratic equation?",
        "options": [
          "ax + b = 0",
          "ax² + bx + c = 0, where a ≠ 0",
          "ax³ + bx² + cx + d = 0",
          "y = mx + c"
        ],
        "correctAnswerIndex": 1,
        "explanation": "A quadratic equation is a second-degree polynomial equation. This means the highest power of the variable is 2, represented as ax² + bx + c = 0, with a not equal to 0."
      },
      {
        "question": "What is the term (b² - 4ac) under the radical in the quadratic formula called?",
        "options": [
          "Denominator",
          "Discriminant",
          "Parabola",
          "Intercept"
        ],
        "correctAnswerIndex": 1,
        "explanation": "The expression b² - 4ac is called the discriminant because it 'discriminates' or distinguishes between the different possible types of roots (real and distinct, real and equal, or imaginary)."
      },
      {
        "question": "If the discriminant of a quadratic equation is negative (D < 0), what can you say about the roots?",
        "options": [
          "They are real and distinct.",
          "They are real and equal.",
          "They are imaginary/complex numbers.",
          "They are both equal to zero."
        ],
        "correctAnswerIndex": 2,
        "explanation": "A negative number under the square root yields an imaginary number. Thus, if the discriminant is less than zero, the roots are complex or imaginary."
      },
      {
        "question": "How many solutions can a quadratic equation have at most?",
        "options": [
          "1",
          "2",
          "3",
          "Infinite"
        ],
        "correctAnswerIndex": 1,
        "explanation": "By the Fundamental Theorem of Algebra, a polynomial equation of degree n has exactly n complex roots (which may be real or imaginary, distinct or repeated). Since a quadratic equation is of degree 2, it has at most 2 solutions."
      },
      {
        "question": "What is the shape of the graph of a quadratic function called?",
        "options": [
          "Circle",
          "Hyperbola",
          "Parabola",
          "Straight line"
        ],
        "correctAnswerIndex": 2,
        "explanation": "The graph of a quadratic equation is a symmetrical curve shaped like a U or an upside-down U, which is mathematically called a parabola."
      }
    ]
  },
  "photosynthesis": {
    "title": "Photosynthesis",
    "subject": "Biology",
    "explanation": "Photosynthesis is the biochemical process by which photoautotrophs (like green plants, algae, and some bacteria) convert light energy from the sun into chemical energy in the form of glucose. The process occurs in the chloroplasts, primarily using the green pigment chlorophyll. The overall chemical equation is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. Photosynthesis consists of two main stages: the Light-Dependent Reactions (which occur in the thylakoid membranes and produce ATP and NADPH while releasing oxygen from water splitting) and the Light-Independent Reactions (Calvin Cycle, which occurs in the stroma and uses ATP and NADPH to fix carbon dioxide into glucose).",
    "simplifiedExplanation": "Think of photosynthesis as the way plants cook their own food! Instead of a stove, plants use solar panels (chlorophyll in their leaves) to capture sunlight. They mix sunlight, carbon dioxide (the air we breathe out), and water from the soil to make sugar (their food) and oxygen (which they release into the air for us to breathe). It's like a magical solar-powered food factory!",
    "example": "Whenever you walk past a green tree, it is actively working as a solar generator. The tree absorbs water from its roots, grabs carbon dioxide gas from the air, and traps sunlight with its leaves. By doing this, it feeds itself so it can grow tall, and releases fresh oxygen back into the atmosphere for you to breathe in.",
    "simplifiedExample": "Think of grass in a park. It doesn't eat hamburgers or apples like us. Instead, it drinks water, drinks in the sunshine, and uses carbon dioxide from the air to make its own sweet food so it can grow green and healthy!",
    "keyPoints": [
      "Occurs inside plant organelles called chloroplasts using chlorophyll.",
      "Converts carbon dioxide (CO₂) and water (H₂O) into glucose (C₆H₁₂O₆) and oxygen (O₂).",
      "Driven by light energy absorbed from the sun.",
      "Divided into Light-Dependent (releases O₂) and Light-Independent / Calvin Cycle (makes glucose) stages.",
      "Supports almost all life on Earth by generating oxygen and forming the base of food chains."
    ],
    "simplifiedKeyPoints": [
      "It is the way green plants make their own food using sunlight.",
      "Plants need three ingredients: Sunlight, Water, and Carbon Dioxide.",
      "It happens inside tiny green parts of the plant called chloroplasts.",
      "The plant makes glucose (sugar for energy) and releases oxygen (which we breathe).",
      "Without it, there would be no oxygen for humans and animals to breathe!"
    ],
    "practiceQuestion": {
      "question": "Which organelle inside a plant cell is the primary site of photosynthesis, and which green pigment absorbs the sunlight?",
      "options": [
        "Mitochondria; Chlorophyll",
        "Chloroplast; Chlorophyll",
        "Chloroplast; Carotenoid",
        "Cell Wall; Cellulose"
      ],
      "correctAnswerIndex": 1,
      "explanation": "Photosynthesis takes place within specialized organelles called chloroplasts. Chlorophyll is the green pigment inside these chloroplasts that absorbs light energy to fuel the chemical reactions."
    },
    "quiz": [
      {
        "question": "What are the primary raw materials (reactants) needed by plants for photosynthesis?",
        "options": [
          "Glucose and Oxygen",
          "Oxygen and Water",
          "Carbon Dioxide and Water",
          "Carbon Dioxide and Glucose"
        ],
        "correctAnswerIndex": 2,
        "explanation": "Plants require carbon dioxide (absorbed through leaves) and water (absorbed through roots) to carry out photosynthesis in the presence of sunlight."
      },
      {
        "question": "Which gas is released as a byproduct during photosynthesis?",
        "options": [
          "Carbon Dioxide",
          "Oxygen",
          "Nitrogen",
          "Hydrogen"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Oxygen is generated during the light-dependent reactions of photosynthesis when water molecules are split, and it is released into the atmosphere."
      },
      {
        "question": "Where do the light-independent reactions (Calvin Cycle) take place in the chloroplast?",
        "options": [
          "Thylakoid membrane",
          "Stroma",
          "Mitochondrial matrix",
          "Cell membrane"
        ],
        "correctAnswerIndex": 1,
        "explanation": "While light-dependent reactions occur in the thylakoid membranes, the light-independent reactions (Calvin Cycle) occur in the fluid-filled space of the chloroplast called the stroma."
      },
      {
        "question": "What is the green pigment in plants that traps solar energy called?",
        "options": [
          "Hemoglobin",
          "Chlorophyll",
          "Melanin",
          "Carotene"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Chlorophyll is the chemical pigment that absorbs red and blue light from the sun, reflecting green light and giving leaves their green color."
      },
      {
        "question": "What is the main chemical energy product created by photosynthesis?",
        "options": [
          "Starch",
          "Glucose (Sugar)",
          "Protein",
          "Carbonic acid"
        ],
        "correctAnswerIndex": 1,
        "explanation": "The primary product of photosynthesis is glucose (C₆H₁₂O₆), a simple sugar that plants use as a source of energy for growth and cellular functions."
      }
    ]
  },
  "newton's laws of motion": {
    "title": "Newton's Laws of Motion",
    "subject": "Physics",
    "explanation": "Sir Isaac Newton formulated three fundamental laws of motion that describe the relationship between a body and the forces acting upon it, and its motion in response to those forces. \n1. **First Law (Inertia)**: An object at rest remains at rest, and an object in motion continues in motion with a constant velocity, unless acted upon by a net external force.\n2. **Second Law (F = ma)**: The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. The vector equation is F = ma.\n3. **Third Law (Action & Reaction)**: For every action, there is an equal and opposite reaction. If object A exerts a force on object B, object B exerts an equal and opposite force on object A.",
    "simplifiedExplanation": "Newton's laws are three simple rules that explain how things move! \n1. **The Lazy Rule (Inertia)**: Things are lazy. A sleeping dog stays sleeping, and a rolling ball keeps rolling unless something stops it.\n2. **The Push Rule (F=ma)**: If you push something harder, it speeds up faster. Pushing a heavy bowling ball is much harder than pushing a light tennis ball.\n3. **The Bounce-Back Rule**: Force is a team sport. If you jump off a skateboard, you push the skateboard backward, and it pushes you forward!",
    "example": "Think of a rocket launch. The engines fire gas downward (Action). In return, the gas pushes the rocket upward (Reaction) with equal force, launching it into space. This is Newton's Third Law. The massive force accelerates the rocket according to the Second Law (Force = mass × acceleration). Once in the vacuum of space with no air resistance or gravity, the rocket will coast forever at a constant speed according to the First Law.",
    "simplifiedExample": "Think about jumping on a trampoline. When you push down hard on the trampoline with your feet (Action), the trampoline pushes back up against you with the same strength, launching you high into the air (Reaction)! That is the Third Law.",
    "keyPoints": [
      "First Law introduces the concept of inertia (resistance to changes in motion).",
      "Second Law defines force quantitatively as F = ma (Force = mass × acceleration).",
      "Third Law states that forces always occur in matched, opposite pairs.",
      "These laws form the foundation of classical mechanics.",
      "Mass is a measure of an object's inertia; heavier objects require more force to accelerate."
    ],
    "simplifiedKeyPoints": [
      "First Law: Things keep doing what they are already doing unless a force makes them stop.",
      "Second Law: Pushing something harder makes it accelerate faster (Force = Mass × Acceleration).",
      "Third Law: If you push something, it pushes back with the exact same power in the opposite direction.",
      "A force is simply a push or a pull.",
      "Heavier objects have more 'inertia', meaning they are harder to start or stop."
    ],
    "practiceQuestion": {
      "question": "If a net force of 15 N is applied to a toy car with a mass of 3 kg, what is the acceleration of the toy car?",
      "options": [
        "5 m/s²",
        "45 m/s²",
        "0.2 m/s²",
        "12 m/s²"
      ],
      "correctAnswerIndex": 0,
      "explanation": "According to Newton's Second Law, F = ma. Rearranging the formula to find acceleration gives a = F / m. Plugging in the values: a = 15 N / 3 kg = 5 m/s²."
    },
    "quiz": [
      {
        "question": "Which of Newton's laws is also known as the Law of Inertia?",
        "options": [
          "First Law",
          "Second Law",
          "Third Law",
          "Law of Gravitation"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Newton's First Law is called the Law of Inertia because inertia is the natural tendency of objects to resist any change in their state of rest or motion."
      },
      {
        "question": "What mathematical equation represents Newton's Second Law of Motion?",
        "options": [
          "E = mc²",
          "F = ma",
          "v = u + at",
          "p = mv"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Newton's Second Law states that force (F) equals mass (m) multiplied by acceleration (a), expressed as F = ma."
      },
      {
        "question": "A swimmer pushes the water backward to move forward. Which law of motion explains this?",
        "options": [
          "First Law",
          "Second Law",
          "Third Law",
          "None of the above"
        ],
        "correctAnswerIndex": 2,
        "explanation": "This represents the Third Law (action-reaction). The action is the swimmer pushing water backward; the reaction is the water pushing the swimmer forward with equal force."
      },
      {
        "question": "If you double the force applied to an object but keep its mass the same, what happens to its acceleration?",
        "options": [
          "It stays the same.",
          "It is cut in half.",
          "It doubles.",
          "It quadruples."
        ],
        "correctAnswerIndex": 2,
        "explanation": "Since F = ma, acceleration is directly proportional to force. If the force is doubled and mass is constant, acceleration must also double."
      },
      {
        "question": "Why is it harder to stop a heavy truck than a small car moving at the same speed?",
        "options": [
          "The truck has less friction.",
          "The truck has greater inertia due to its larger mass.",
          "The car has more kinetic energy.",
          "The truck has less mass."
        ],
        "correctAnswerIndex": 1,
        "explanation": "Mass is the quantitative measure of inertia. Because the truck has a much larger mass, it has much more inertia, making it more resistant to changes in its motion (stopping)."
      }
    ]
  },
  "water cycle": {
    "title": "Water Cycle",
    "subject": "Geography / Earth Science",
    "explanation": "The water cycle, also known as the hydrologic cycle, is the continuous movement of water on, above, and below the surface of the Earth. Driven by solar radiation and gravity, it describes how water changes states between liquid, solid, and gas. The main processes are:\n1. **Evaporation**: Sun heats water in oceans/lakes, turning it into vapor.\n2. **Transpiration**: Plants release water vapor through stomata in leaves.\n3. **Condensation**: Water vapor cools and turns into liquid droplets, forming clouds.\n4. **Precipitation**: Rain, snow, sleet, or hail falls to Earth.\n5. **Infiltration & Runoff**: Water sinks into soil (infiltration) or flows over land into rivers (runoff).",
    "simplifiedExplanation": "The water cycle is Earth's giant recycling system for water! It works in a big circle: \n1. **Sun Heat**: The sun warms up water in rivers and oceans, turning it into invisible steam (Evaporation).\n2. **Cloud Making**: The steam floats up into the cold sky and turns back into tiny water droplets, creating clouds (Condensation).\n3. **Rain Time**: When clouds get too heavy, they drop water as rain or snow (Precipitation).\n4. **Refill**: The rain water flows back into rivers, lakes, and oceans, and the cycle starts all over again!",
    "example": "Have you ever noticed puddles disappearing after a rainy day? The puddle doesn't just vanish. The sun heats the liquid water, turning it into invisible water vapor gas that rises into the air. Eventually, that exact water cools in the sky, becomes part of a cloud, and falls down elsewhere as rain weeks later. You might be drinking water that once was in a puddle in another country!",
    "simplifiedExample": "If you leave a cup of water outside in the hot sun, the water level slowly goes down. That's because the sun is heating the water and taking it up to the sky to make clouds! Later, that same water will fall down somewhere else as rain.",
    "keyPoints": [
      "Driven by heat from the sun and the pull of Earth's gravity.",
      "Consists of main stages: Evaporation, Transpiration, Condensation, Precipitation, and Runoff.",
      "Water changes states between liquid, gas (vapor), and solid (ice/snow).",
      "Purifies water as it evaporates, leaving salts and impurities behind.",
      "Maintains the global distribution of water resources and influences climate."
    ],
    "simplifiedKeyPoints": [
      "It is Earth's natural way of recycling all its water.",
      "The sun acts as the motor, heating up water to make it rise.",
      "Clouds are formed when rising water vapor cools down and turns back into liquid.",
      "Precipitation is just a fancy science word for rain, snow, or hail.",
      "The same water has been recycling on Earth for millions of years!"
    ],
    "practiceQuestion": {
      "question": "What is the process called when plants absorb water through roots and release it as water vapor into the air?",
      "options": [
        "Evaporation",
        "Condensation",
        "Transpiration",
        "Precipitation"
      ],
      "correctAnswerIndex": 2,
      "explanation": "Transpiration is the biological process where plants absorb water from the soil and release water vapor into the air through microscopic pores (stomata) on their leaves."
    },
    "quiz": [
      {
        "question": "What energy source drives the entire water cycle?",
        "options": [
          "Wind energy",
          "Geothermal heat",
          "Solar radiation (Sun)",
          "Ocean currents"
        ],
        "correctAnswerIndex": 2,
        "explanation": "The sun is the engine of the water cycle. It provides the heat energy required to evaporate liquid water from oceans, lakes, and soil."
      },
      {
        "question": "Which term describes water changing from an invisible gas (vapor) into liquid water droplets to form clouds?",
        "options": [
          "Evaporation",
          "Condensation",
          "Sublimation",
          "Infiltration"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Condensation is the phase transition from gas to liquid. In the atmosphere, it happens when warm water vapor rises, cools, and clusters to form clouds."
      },
      {
        "question": "What is precipitation?",
        "options": [
          "Water vapor rising from oceans",
          "Rain, snow, sleet, or hail falling to the ground",
          "Water soaking deep into the ground",
          "Plants releasing water vapor"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Precipitation is any product of atmospheric condensation that falls under gravity, such as rain, drizzle, snow, sleet, or hail."
      },
      {
        "question": "What is the difference between evaporation and transpiration?",
        "options": [
          "Evaporation is for plants, transpiration is for oceans.",
          "Evaporation happens only at night, while transpiration is daytime only.",
          "Evaporation is water turning to gas from open surfaces, while transpiration is water vapor released specifically by plants.",
          "There is no difference."
        ],
        "correctAnswerIndex": 2,
        "explanation": "Evaporation is the general conversion of liquid water to gas from open water bodies or soil. Transpiration is the biological release of water vapor specifically from plant leaves."
      },
      {
        "question": "What happens to the total amount of water on Earth over time through the water cycle?",
        "options": [
          "It increases because of heavy rains.",
          "It decreases because water escape into space.",
          "It remains constant; it is only recycled in different forms.",
          "It fluctuates randomly."
        ],
        "correctAnswerIndex": 2,
        "explanation": "The water cycle is a closed system. The total amount of water on Earth remains relatively constant over time; it simply changes states and shifts between reservoirs."
      }
    ]
  },
  "pythagorean theorem": {
    "title": "Pythagorean Theorem",
    "subject": "Mathematics",
    "explanation": "The Pythagorean Theorem is a fundamental relation in Euclidean geometry among the three sides of a right triangle. It states that in any right-angled triangle, the area of the square whose side is the hypotenuse (the side opposite the right angle, denoted by c) is equal to the sum of the areas of the squares on the other two sides (denoted by a and b). The theorem is written as the algebraic equation: a² + b² = c². This theorem allows us to calculate the length of any side of a right triangle if we know the lengths of the other two sides.",
    "simplifiedExplanation": "The Pythagorean Theorem is a magic rule for triangles that have a perfect L-shaped corner (a 90-degree right angle). If you measure the two shorter sides, square them (multiply each by itself), and add them together, it will equal the square of the longest diagonal side (the hypotenuse). The formula is: a² + b² = c².",
    "example": "Imagine you want to paint a window on the second floor of a house, which is 4 meters off the ground. You place the base of your ladder 3 meters away from the wall to prevent it from slipping. How long must the ladder be? Using the theorem: 3² + 4² = c² (9 + 16 = 25). The square root of 25 is 5. So, you need exactly a 5-meter ladder!",
    "simplifiedExample": "Imagine you are walking around a rectangular park. Instead of walking 3 blocks East and then 4 blocks North, you walk diagonally across the grass. The Pythagorean theorem helps you calculate that this diagonal walk is exactly 5 blocks long!",
    "keyPoints": [
      "Only applies to right-angled triangles (triangles with a 90° angle).",
      "The hypotenuse (c) is always the longest side and lies opposite the right angle.",
      "The formula is expressed as a² + b² = c².",
      "Can be used to calculate distances in coordinate planes (distance formula).",
      "Numbers that satisfy the formula (like 3, 4, 5) are called Pythagorean triples."
    ],
    "simplifiedKeyPoints": [
      "It only works on triangles with a right-angle (a corner like the letter 'L').",
      "The longest side is called the hypotenuse.",
      "The formula is a² + b² = c².",
      "It helps builders, painters, and carpenters measure diagonal lines accurately.",
      "Set of whole numbers that fit the formula perfectly (like 3, 4, and 5) are called triples."
    ],
    "practiceQuestion": {
      "question": "A right triangle has shorter sides of length a = 5 cm and b = 12 cm. What is the length of the hypotenuse, c?",
      "options": [
        "13 cm",
        "17 cm",
        "15 cm",
        "144 cm"
      ],
      "correctAnswerIndex": 0,
      "explanation": "Using a² + b² = c²: we get 5² + 12² = c² which is 25 + 144 = 169. Taking the square root of 169 gives c = 13 cm."
    },
    "quiz": [
      {
        "question": "For what type of triangles does the Pythagorean Theorem apply?",
        "options": [
          "Equilateral triangles",
          "Isosceles triangles",
          "Right-angled triangles",
          "Obtuse triangles"
        ],
        "correctAnswerIndex": 2,
        "explanation": "The Pythagorean Theorem is strictly a property of right-angled triangles, which have one interior angle equal to 90 degrees."
      },
      {
        "question": "In a right triangle, what is the longest side opposite the 90-degree angle called?",
        "options": [
          "Adjacent",
          "Opposite",
          "Hypotenuse",
          "Radius"
        ],
        "correctAnswerIndex": 2,
        "explanation": "The hypotenuse is the longest side of a right-angled triangle, and it is always situated directly opposite the right angle."
      },
      {
        "question": "Which equation represents the Pythagorean Theorem?",
        "options": [
          "a + b = c",
          "ab = c²",
          "a² + b² = c²",
          "a² - b² = c²"
        ],
        "correctAnswerIndex": 2,
        "explanation": "The Pythagorean Theorem is algebraically formulated as a² + b² = c², where c is the hypotenuse and a and b are the other two sides."
      },
      {
        "question": "Which of the following sets of numbers forms a Pythagorean triple (satisfies a² + b² = c²)?",
        "options": [
          "1, 2, 3",
          "3, 4, 5",
          "5, 10, 15",
          "2, 4, 6"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Checking 3, 4, 5: 3² + 4² = 9 + 16 = 25. Since 5² = 25, the numbers satisfy the relation a² + b² = c², making it a Pythagorean triple."
      },
      {
        "question": "If the hypotenuse of a right triangle is 10 cm and one side is 6 cm, what is the length of the other side?",
        "options": [
          "4 cm",
          "8 cm",
          "16 cm",
          "64 cm"
        ],
        "correctAnswerIndex": 1,
        "explanation": "Using a² + b² = c²: here, a² + 6² = 10² => a² + 36 = 100 => a² = 64 => a = 8 cm."
      }
    ]
  },
  "linear equation": {
    "title": "Linear Equation",
    "subject": "Mathematics",
    "explanation": "A linear equation is an algebraic equation of the first degree, meaning that the highest exponent of the variables is exactly 1. When plotted on a coordinate plane, the graph of a linear equation forms a straight line. The standard form for a linear equation in one variable is ax + b = 0 (where a and b are constants and a ≠ 0). For two variables, the standard form is Ax + By = C, or the slope-intercept form: y = mx + c, where m represents the slope of the line and c represents the y-intercept (the point where the line crosses the y-axis). Solving a linear equation involves finding the value of the variable(s) that makes the equation true, usually by isolating the variable using inverse operations.",
    "simplifiedExplanation": "Imagine a simple math rule that draws a perfectly straight line on a graph paper, like a laser beam! This is called a linear equation. The word 'linear' has the word 'line' right inside it! The highest power of the letter (like x or y) is always just 1 (no squares like x²). A classic way to write it is y = mx + c. If you change x, y changes in a steady, predictable way.",
    "example": "If you rent a bicycle for a flat fee of $5 plus $2 for every hour you ride it, the total cost (y) can be calculated using the linear equation: y = 2x + 5 (where x is the number of hours). If you ride for 3 hours, the cost is y = 2(3) + 5 = $11. Since the rate of $2 per hour stays constant, this forms a straight line when plotted on a graph.",
    "simplifiedExample": "Think about saving money in a piggy bank. You start with $5, and every week you add $2. The total money you have is y = 2x + 5, where x is the number of weeks. This is a linear equation because your savings grow at the exact same speed every single week, drawing a straight line up on a chart!",
    "keyPoints": [
      "The highest exponent of any variable in the equation is exactly 1.",
      "The graph of a linear equation is always a straight line.",
      "The slope-intercept form is y = mx + c, where m is the slope and c is the y-intercept.",
      "The standard form in one variable is ax + b = 0, where a ≠ 0.",
      "Solving the equation requires isolating the variable using balanced operations on both sides."
    ],
    "simplifiedKeyPoints": [
      "It always draws a straight line on a graph—no curves, no loops!",
      "None of the letters (variables) can have exponents larger than 1 (no squared or cubed letters).",
      "It represents a steady, constant rate of change (like saving the same amount of money each week).",
      "The standard formula for a line is y = mx + c.",
      "To solve it, you just need to get the variable all by itself on one side."
    ],
    "practiceQuestion": {
      "question": "Which of the following equations represents a linear equation?",
      "options": [
        "y = 3x² + 2",
        "y = 4x - 7",
        "y = 5/x",
        "y = √x + 3"
      ],
      "correctAnswerIndex": 1,
      "explanation": "y = 4x - 7 is a linear equation because the variable x has an exponent of 1. The others are quadratic (x²), rational (1/x), or radical (√x) equations."
    },
    "quiz": [
      {
        "question": "What is the slope (m) of the linear equation y = -3x + 8?",
        "options": [
          "8",
          "-3",
          "3",
          "8/3"
        ],
        "correctAnswerIndex": 1,
        "explanation": "In the slope-intercept form y = mx + c, the coefficient of x is the slope m. For y = -3x + 8, the slope is -3."
      },
      {
        "question": "What is the y-intercept of the line represented by the equation y = 2x + 5?",
        "options": [
          "2",
          "5",
          "(0, 2)",
          "(5, 0)"
        ],
        "correctAnswerIndex": 1,
        "explanation": "In y = mx + c, the constant c is the y-intercept. For y = 2x + 5, the y-intercept is 5, representing the coordinate (0, 5)."
      },
      {
        "question": "What is the value of x that solves the linear equation 3x - 6 = 12?",
        "options": [
          "2",
          "4",
          "6",
          "18"
        ],
        "correctAnswerIndex": 2,
        "explanation": "To solve 3x - 6 = 12, add 6 to both sides to get 3x = 18. Then divide both sides by 3 to isolate x, giving x = 6."
      },
      {
        "question": "What kind of line is represented by the equation y = 4?",
        "options": [
          "Vertical line",
          "Horizontal line",
          "Diagonal line going up",
          "Diagonal line going down"
        ],
        "correctAnswerIndex": 1,
        "explanation": "An equation of the form y = k (where k is a constant) represents a horizontal line parallel to the x-axis, where the y-value is always 4 regardless of the x-value."
      },
      {
        "question": "If two lines are parallel, what can you say about their slopes?",
        "options": [
          "Their slopes are negative reciprocals.",
          "Their slopes are equal.",
          "The product of their slopes is -1.",
          "One slope is double the other."
        ],
        "correctAnswerIndex": 1,
        "explanation": "Parallel lines run in the exact same direction and never intersect, which means they must have the exact same steepness or slope (m₁ = m₂)."
      }
    ]
  }
};
