import CodeBlock from "../components/CodeBlock.jsx";
import Callout from "../components/Callout.jsx";
import Quiz from "../components/Quiz.jsx";
import { classesQuiz } from "../data/quizzes.js";
import "./Pages.css";

export default function ClassesPage({ onNavigate }) {
  return (
    <div className="page container">
      <div className="page-hero">
        <div className="page-hero-eyebrow">
          <span className="page-hero-badge">Section 1 of 4</span>
          <span className="eyebrow">Core Concept</span>
        </div>
        <h1>Classes</h1>
        <p className="page-hero-sub">
          The starting point of Object-Oriented Programming. Before you can create anything in
          OOP, you need a design for it &mdash; that design is called a class.
        </p>
      </div>

      <section className="page-section prose">
        <h2><span className="page-section-tag">Abstract Concept</span> What Is a Class?</h2>
        <p>
          A <strong>class</strong> is a blueprint, template or design for creating something. On
          its own, a class is not a real, usable object &mdash; it simply describes what that
          object will be made of and what it will be able to do. Nothing is "real" yet; it is just
          the plan.
        </p>

        <Callout type="analogy" title="Analogy: The House Blueprint">
          <p>
            An architect draws a <strong>blueprint</strong> for a house. The blueprint specifies
            that every house built from it will have a front door, a certain number of bedrooms,
            and a kitchen. You cannot live inside the blueprint &mdash; it is just paper. But a
            builder can use that same blueprint over and over again to construct many real
            houses, each following the same design.
          </p>
          <p>In programming terms, the blueprint is the <strong>class</strong>.</p>
        </Callout>

        <div className="definition-card">
          <div className="definition-card-label">Working Definition</div>
          <p>
            A class defines two things that every object made from it will share: its{" "}
            <strong>properties</strong> (the data it holds) and its <strong>methods</strong> (the
            actions it can perform).
          </p>
        </div>

        <p>
          For example, a programmer building a school management system might design a class
          called <code>Student</code>. The class would specify that every student has a name, a
          date of birth and a list of grades (properties), and that every student can be
          enrolled onto a course or have their average grade calculated (methods). The class
          itself does not represent any one real student &mdash; it is the general design shared
          by all of them.
        </p>

        <ul>
          <li>A class is written <strong>once</strong>, by the programmer.</li>
          <li>A class can be reused to create <strong>many</strong> objects that all share its design.</li>
          <li>Classes keep related data and behaviour organised together, instead of scattered across a program.</li>
        </ul>
      </section>

      <section className="page-section prose">
        <h2><span className="page-section-tag tag-python">In Python</span> Defining a Class</h2>
        <p>
          In Python, a class is created using the <code>class</code> keyword, followed by the
          class name and a colon. By convention, class names use <strong>PascalCase</strong>{" "}
          (each word starts with a capital letter, no underscores), which makes them easy to
          tell apart from ordinary variables and functions.
        </p>

        <CodeBlock
          filename="dog.py"
          code={`class Dog:
    """A simple blueprint describing a dog."""
    pass`}
        />

        <p>
          This class is valid Python, but it is not very useful yet &mdash; it has no properties
          and no methods. A class becomes useful once it defines what data its objects will
          store, and what actions they can perform. This is usually done with a special method
          called <code>__init__</code>, which runs automatically every time a new object is
          created from the class.
        </p>

        <CodeBlock
          filename="dog.py"
          code={`class Dog:
    """A blueprint describing a dog, with a name, breed and age."""

    def __init__(self, name, breed, age):
        self.name = name
        self.breed = breed
        self.age = age

    def bark(self):
        return f"{self.name} says Woof!"`}
        />

        <p>
          Notice that every method inside the class &mdash; including <code>__init__</code> and{" "}
          <code>bark</code> &mdash; takes <code>self</code> as its first parameter. <code>self</code>{" "}
          represents whichever specific object the method is being used on. You will meet{" "}
          <code>self</code>, <code>__init__</code> and methods properly in the next two sections.
        </p>

        <Callout type="warning" title="Common Mistake">
          <p>
            Writing a class does not create any objects by itself. The class <code>Dog</code>{" "}
            above is just the design &mdash; no actual dog exists in the program until it is
            used to create one, which you will see in the next section on <strong>Instances</strong>.
          </p>
        </Callout>

        <Callout type="try" title="Try It Yourself">
          <p>
            Open a Python file and type out the <code>Dog</code> class above exactly as shown.
            Run the file. Nothing will print &mdash; and that is correct! A class on its own
            produces no output; it only becomes active once you create an object from it.
          </p>
        </Callout>
      </section>

      <Quiz storageKey="quiz-classes" title="Classes &mdash; Knowledge Check" questions={classesQuiz} />

      <div className="topic-nav">
        <button className="topic-nav-link" onClick={() => onNavigate("home")}>
          <span className="topic-nav-link-dir">&larr; Back to</span>
          <span className="topic-nav-link-title">Course Overview</span>
        </button>
        <button className="topic-nav-link align-right" onClick={() => onNavigate("instances")}>
          <span className="topic-nav-link-dir">Next section &rarr;</span>
          <span className="topic-nav-link-title">Instances</span>
        </button>
      </div>
    </div>
  );
}
