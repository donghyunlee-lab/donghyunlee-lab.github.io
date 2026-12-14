---
layout: page
permalink: /teaching/
title: Teaching
description: University courses at HUFS, browser-graded Python practice, open KOCW lectures, and prior teaching archive.
nav: true
nav_order: 6
---

<nav class="page-jump-nav" aria-label="Teaching sections">
  <a href="#hufs-courses">HUFS Courses</a>
  <a href="#practice-site">Practice Site</a>
  <a href="#online-courses">Online Courses (KOCW)</a>
  <a href="#previous-institution">TUK Archive (2017–2024)</a>
</nav>

## Current &amp; Recent Courses — HUFS (2025 – Present) {#hufs-courses}

Hankuk University of Foreign Studies, Seoul, South Korea.

### 2026 Fall

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04103201</span>
    <h4 class="teaching-course-title">Fundamentals of Social Data Programming</h4>
  </div>
  <p class="teaching-course-desc">An introduction to Python for students with no programming background. Beyond syntax, the course trains students to read, question, and repair AI-generated code — the literacy that matters most once a model writes the first draft.</p>
</div>

{% details Course Details %}

**Course Focus**

- Step-by-step coverage of numbers and strings, lists and tuples, dictionaries and sets, operators, conditionals, loops, functions, file I/O, classes, modules, and packages
- Every concept practiced as a cycle: run it, modify it, diagnose the error, explain the fix
- Google Colab for the first half; VS Code from week 12 onward for multi-file programs

**Learning Objectives**

- Represent social data with appropriate types and structures, and implement processing logic with conditionals, loops, and functions
- Read execution flow and error messages to diagnose boundary, type, index, file path, and exception problems
- Write small programs that load, classify, aggregate, and save anonymized CSV and text data
- Record where AI assistance was used and how it was verified, and explain results with data ethics and reproducibility in mind

{% enddetails %}

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04112201</span>
    <h4 class="teaching-course-title"><a href="{{ '/teaching/tech-development-project/' | relative_url }}">Technology Development Research Project</a></h4>
  </div>
  <p class="teaching-course-desc">A studio course in which each student defines a problem, builds a working service with a coding agent (Claude Code), verifies it, and deploys it. There are no exams: the semester produces a personal homepage and one deployed project, and every student is assessed on whether they can read, run, and explain the changes the agent proposes.</p>
</div>

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04111101</span>
    <h4 class="teaching-course-title">Industrial Data Visualization</h4>
  </div>
  <p class="teaching-course-desc">Select the chart that fits the analytical goal — comparison, trend, distribution, or relationship — and turn an AI-generated draft into a defensible visualization. Students build static charts with Matplotlib and Seaborn, interactive charts with Plotly, and integrate them into a deployed Streamlit dashboard.</p>
</div>

{% details Course Details %}

**Chart Literacy**

- Diagnose how truncated axes, selective ranges, wrong aggregation, and misleading color or labels distort a message
- Control Figure and Axes explicitly rather than accepting library defaults
- Critique and redesign AI-drafted charts on the basis of evidence rather than decoration
- Apply accessibility rules: never encode a category by color alone, keep sufficient contrast, and keep labels readable

**Learning Objectives**

- Choose chart types that match both the data and the intended claim
- Build static charts with Matplotlib and Seaborn, controlling color, axes, annotation, and legends
- Design interactive charts in Plotly and combine multiple charts and widgets into a Streamlit dashboard
- Deliver a one-sentence claim supported by data evidence and a visual narrative, published to the web

{% enddetails %}

### 2026 Spring

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04107101</span>
    <h4 class="teaching-course-title">Object-Oriented Programming</h4>
  </div>
  <p class="teaching-course-desc">Learn the principles and practical applications of Object-Oriented Programming (OOP) — a core paradigm of modern software engineering — through Python. This course cultivates object-oriented design skills for social science data modeling.</p>
</div>

{% details Course Details %}

**What is OOP?**

- A methodology that models programs as interactions among meaningful _objects_, rather than a simple sequence of commands
- Bundles data (state) and functionality (methods) together to solve complex problems intuitively
- A core paradigm that improves code reusability and maintainability

**Learning Objectives**

- Master core Python syntax and develop computational thinking skills
- Understand the four pillars of OOP: Abstraction, Encapsulation, Inheritance, and Polymorphism
- Systematically structure data through classes and objects
- Cultivate design skills for solving social science problems using OOP

{% enddetails %}

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04114101</span>
    <h4 class="teaching-course-title">Deep Learning and Applications</h4>
  </div>
  <p class="teaching-course-desc">Study the theory and practice of artificial neural networks — from individual neurons to modern deep learning architectures (CNN, LSTM, etc.). Implement core mechanisms from scratch with NumPy to understand the mathematical principles, then build practical models with PyTorch for data analysis.</p>
</div>

{% details Course Details %}

**Core Mechanisms**

- Implement deep learning algorithms from scratch with NumPy to understand mathematical foundations
- Hands-on practice with modern neural network architectures using PyTorch
- Applied analysis of image and time-series social science data

**Learning Objectives**

- Clearly understand the mathematical foundations of neural networks and Backpropagation
- Implement a Multi-Layer Perceptron (MLP) from scratch using only NumPy
- Design and train CNN and LSTM models using the PyTorch framework
- Develop practical deep learning skills for image and time-series data

{% enddetails %}

### 2025 Fall

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04103201</span>
    <h4 class="teaching-course-title">Fundamentals of Social Data Programming</h4>
  </div>
  <p class="teaching-course-desc">This course covers the fundamental concepts of programming using Python. Students learn Python data types, operators, conditionals, loops, functions, and classes, and understand Pythonic code, modules, packages, and exception handling.</p>
</div>

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04112101</span>
    <h4 class="teaching-course-title">Understanding Technology Development Research</h4>
  </div>
  <p class="teaching-course-desc">Understand technology management and the high-tech industry. Learn methodologies for technology development based on consumer preference and market analysis, and study factors in the commercialization process of new technologies.</p>
</div>

<div class="teaching-course">
  <div class="teaching-course-head">
    <span class="teaching-course-code">M04111101</span>
    <h4 class="teaching-course-title">Industrial Data Visualization</h4>
  </div>
  <p class="teaching-course-desc">Learn data preprocessing using Python, focusing on NumPy and Pandas libraries, and visualize data effectively with Matplotlib.</p>
</div>

## Practice Site {#practice-site}

<div class="lab-contact-box teaching-feature-card">
  <div class="teaching-course-head mb-2">
    <h3 class="teaching-feature-title mb-0">Python Coding Practice</h3>
    <span class="badge lab-tag">Browser-Graded</span>
  </div>
  <p class="mb-3">Python coding problems you solve in the browser, with nothing to install. You complete one function, and it is graded on visible examples and hidden tests — with a new problem each day and a timed mock exam. No sign-up: your code and progress stay in your browser.</p>
  <a class="btn btn-sm btn-outline-primary" href="https://donghyunlee.kr/practice/en/">Open Practice Site →</a>
</div>

## Online Courses (KOCW) {#online-courses}

<div class="teaching-course">
  <div class="teaching-course-head">
    <h4 class="teaching-course-title"><a href="http://kocw.net/home/cview.do?cid=3aeee0aa8ad8e840">Python Programming</a></h4>
    <span class="badge lab-tag">KOCW</span>
  </div>
  <p class="teaching-course-desc">Python fundamentals for data analysis: variables, operators, conditionals, loops, functions, NumPy, and Pandas.</p>
</div>

<div class="teaching-course">
  <div class="teaching-course-head">
    <h4 class="teaching-course-title"><a href="http://www.kocw.net/home/search/kemView.do?kemId=1368521">Python Programming 2</a></h4>
    <span class="badge lab-tag">KOCW</span>
  </div>
  <p class="teaching-course-desc">Object-oriented programming and core Python concepts.</p>
</div>

<div class="teaching-course">
  <div class="teaching-course-head">
    <h4 class="teaching-course-title"><a href="http://www.kocw.net/home/search/kemView.do?kemId=1335286">R Programming (Big Data Analysis)</a></h4>
    <span class="badge lab-tag">KOCW</span>
  </div>
  <p class="teaching-course-desc">R for data analysis: preprocessing, visualization, descriptive statistics, and regression.</p>
</div>

<div class="teaching-course">
  <div class="teaching-course-head">
    <h4 class="teaching-course-title"><a href="http://www.kocw.net/home/search/kemView.do?kemId=1351017">JAVA Programming (Fundamentals of Programming)</a></h4>
    <span class="badge lab-tag">KOCW</span>
  </div>
  <p class="teaching-course-desc">Core programming concepts in Java, with an introduction to object-oriented programming.</p>
</div>

## Previous Institution — Tech University of Korea (2017 – 2024) {#previous-institution}

Siheung-si, South Korea.

<div class="teaching-summary-wrap">
  <table class="teaching-summary-table">
    <thead>
      <tr>
        <th scope="col">Course</th>
        <th scope="col">Core Focus</th>
        <th scope="col">Terms Taught</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Big Data Analysis</strong> <code>AEB43017</code></td>
        <td>R programming, statistics, preprocessing, visualization, and regression</td>
        <td>Spring 2018 – 2024 (7 terms)</td>
      </tr>
      <tr>
        <td><strong>Fundamentals of Programming</strong> <code>AEB13018</code></td>
        <td>Core programming concepts and object-oriented techniques with Java</td>
        <td>Spring 2017 – 2024 (8 terms)</td>
      </tr>
      <tr>
        <td><strong>Programming and Data Analysis</strong> <code>AEB21022</code></td>
        <td>Python programming, classes, modules, and data preprocessing</td>
        <td>Fall 2021 – 2023 (3 terms)</td>
      </tr>
      <tr>
        <td><strong>Advanced IT Service Techniques</strong> <code>AEB33017</code></td>
        <td>Machine learning and deep learning applications with Python</td>
        <td>Fall 2017 – 2021 (5 terms)</td>
      </tr>
      <tr>
        <td><strong>Management Capstone Design (Planning, 1 &amp; 2)</strong> <code>AEB34002 / AEB44011 / AEB34013</code></td>
        <td>Undergraduate graduation research planning and capstone methodology</td>
        <td>2018 – 2024 (13 offerings)</td>
      </tr>
      <tr>
        <td><strong>Understanding Programming / Corporate Data Analysis</strong> <code>AEB23017 / AEB33013</code></td>
        <td>Foundational R programming and empirical corporate data analysis</td>
        <td>Spring 2017, Fall 2017 – 2019</td>
      </tr>
      <tr>
        <td><strong>Graduate Courses (MIS &amp; Technology Management)</strong> <code>BIM61019 / BIM60001</code></td>
        <td>Information strategy, management innovation, and new technology management</td>
        <td>Fall 2017 – 2019 (3 terms)</td>
      </tr>
    </tbody>
  </table>
</div>

<details class="teaching-archive" markdown="1">
<summary>View full semester-by-semester archive (15 semesters, 2017–2024)</summary>

#### 2024 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2023 Fall

- **[AEB21022] Programming and Data Analysis**<br>Basic programming with Python, covering object-oriented concepts such as classes, modules, and packages and introduction to data preprocessing.

---

#### 2023 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2022 Fall

- **[AEB21022] Programming and Data Analysis**<br>Basic programming with Python, covering object-oriented concepts such as classes, modules, and packages and introduction to data preprocessing.
- **[AEB34013] Management Capstone Design 2**<br>Graduate research using advanced research methodologies.
- **[AEB34002] Management Capstone Design Planning**<br>Exploration of graduation research topics and foundational research methodologies.

---

#### 2022 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2021 Fall

- **[AEB21022] Programming and Data Analysis**<br>Basic programming with Python, covering object-oriented concepts such as classes, modules, and packages and introduction to data preprocessing.
- **[AEB33017] Advanced IT Service Techniques**<br>Deep learning and machine learning concepts with practical Python applications.
- **[AEB34013] Management Capstone Design 2**<br>Graduate research using advanced research methodologies.
- **[AEB34002] Management Capstone Design Planning**<br>Exploration of graduation research topics and foundational research methodologies.

---

#### 2021 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2020 Fall

- **[AEB33017] Advanced IT Service Techniques**<br>Deep learning and machine learning concepts with practical Python applications.
- **[AEB34013] Management Capstone Design 2**<br>Graduate research using advanced research methodologies.
- **[AEB34002] Management Capstone Design Planning**<br>Exploration of graduation research topics and foundational research methodologies.

---

#### 2020 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2019 Fall

- **[AEB33017] Advanced IT Service Techniques**<br>Deep learning and machine learning concepts with practical Python applications.
- **[AEB23017] Understanding Programming**<br>Basics of programming and data analysis using R.
- **[AEB34013] Management Capstone Design 2**<br>Graduate research using advanced research methodologies.
- **[AEB34002] Management Capstone Design Planning**<br>Exploration of graduation research topics and foundational research methodologies.
- **[BIM61019] Graduate Course: Information Strategy and Management Innovation**<br>Theories of MIS, focusing on big data, AI, and other emerging technologies.

---

#### 2019 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2018 Fall

- **[AEB33017] Advanced IT Service Techniques**<br>Deep learning and machine learning concepts with practical Python applications.
- **[AEB23017] Understanding Programming**<br>Basics of programming and data analysis using R.
- **[AEB34013] Management Capstone Design 2**<br>Graduate research using advanced research methodologies.
- **[AEB34002] Management Capstone Design Planning**<br>Exploration of graduation research topics and foundational research methodologies.
- **[BIM60001] Graduate Course: New Technology Management**<br>Core concepts of technology management and innovation theories.

---

#### 2018 Spring

- **[AEB43017] Big Data Analysis**<br>R programming and statistics. Covers fundamental concepts of data, regression analysis, basic programming, data preprocessing, and visualization using R.
- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB44011] Management Capstone Design 1**<br>Performing graduate research using research methodologies.

---

#### 2017 Fall

- **[AEB33017] Advanced IT Service Techniques**<br>Deep learning and machine learning concepts with practical Python applications.
- **[AEB23017] Understanding Programming**<br>Basics of programming and data analysis using R.
- **[AEB34013] Management Capstone Design 2**<br>Graduate research using advanced research methodologies.
- **[AEB34002] Management Capstone Design Planning**<br>Exploration of graduation research topics and foundational research methodologies.
- **[BIM61019] Graduate Course: Information Strategy and Management Innovation**<br>Theories of MIS, focusing on big data, AI, and other emerging technologies.

---

#### 2017 Spring

- **[AEB13018] Fundamentals of Programming**<br>Basic programming with JAVA, focusing on fundamental programming concepts and techniques.
- **[AEB33013] Corporate Data Analysis**<br>Empirical analysis of corporate data using R and statistical methods.

</details>
