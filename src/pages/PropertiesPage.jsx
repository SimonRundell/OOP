import CodeBlock from "../components/CodeBlock.jsx";
import Callout from "../components/Callout.jsx";
import Quiz from "../components/Quiz.jsx";
import { propertiesQuiz } from "../data/quizzes.js";
import "./Pages.css";

export default function PropertiesPage({ onNavigate }) {
  return (
    <div className="page container">
      <div className="page-hero">
        <div className="page-hero-eyebrow">
          <span className="page-hero-badge">Section 4 of 4</span>
          <span className="eyebrow">Core Concept</span>
        </div>
        <h1>Properties</h1>
        <p className="page-hero-sub">
          Every object needs to store information about itself. That information is held in its
          properties, also known as attributes.
        </p>
      </div>

      <section className="page-section prose">
        <h2><span className="page-section-tag">Abstract Concept</span> What Is a Property?</h2>
        <p>
          A <strong>property</strong> (also called an <strong>attribute</strong>) is a piece of
          data that describes an object &mdash; its state or characteristics. If methods are the
          verbs describing what an object can do, properties are the <em>nouns</em> and{" "}
          <em>adjectives</em> describing what an object <em>has</em> or <em>is</em>.
        </p>

        <Callout type="analogy" title="Analogy: The House's Own Details">
          <p>
            Every house built from the blueprint has its own specific details: its exact
            address, the colour it was painted, how many people currently live there. These
            details can be different for every house, even though they all came from the same
            blueprint and have the same kinds of details recorded about them.
          </p>
          <p>Those details are the equivalent of <strong>properties</strong> in programming.</p>
        </Callout>

        <div className="definition-card">
          <div className="definition-card-label">Working Definition</div>
          <p>
            A property is a named piece of data attached to an object. A class defines{" "}
            <em>which</em> properties its instances will have; each instance then stores its own
            specific <em>values</em> for those properties.
          </p>
        </div>

        <p>
          For the <code>Student</code> class, sensible properties would be <code>name</code>,{" "}
          <code>date_of_birth</code> and <code>grades</code>. Every student object has these
          same kinds of data, but the actual values stored &mdash; the name, the birth date,
          the grades &mdash; are unique to each student.
        </p>
      </section>

      <section className="page-section prose">
        <h2><span className="page-section-tag tag-python">In Python</span> Setting and Using Properties</h2>
        <p>
          In Python, properties are usually set inside the <code>__init__</code> method using{" "}
          <code>self.property_name = value</code>. Writing <code>self.</code> before the name
          attaches that value permanently to the current object, so it can be read or changed at
          any time afterwards &mdash; not just inside <code>__init__</code>.
        </p>

        <CodeBlock
          filename="dog.py"
          code={`class Dog:
    def __init__(self, name, breed, age):
        self.name = name    # instance property
        self.breed = breed  # instance property
        self.age = age      # instance property`}
        />

        <p>
          Once an instance exists, its properties are read and updated using dot notation,{" "}
          <code>object.property</code>:
        </p>

        <CodeBlock
          filename="dog.py"
          code={`rex = Dog("Rex", "Labrador", 3)

print(rex.name)   # Rex   -- reading a property
rex.age = 4        # updating a property directly
print(rex.age)     # 4`}
        />

        <p>
          Properties set this way, using <code>self.</code> inside <code>__init__</code>, are
          called <strong>instance attributes</strong> &mdash; each object gets its own separate
          copy. Python also allows <strong>class attributes</strong>, written directly inside
          the class body (not inside a method). These are shared by every instance of the class:
        </p>

        <CodeBlock
          filename="dog.py"
          code={`class Dog:
    species = "Canine"          # class attribute - shared by ALL dogs

    def __init__(self, name, breed, age):
        self.name = name         # instance attribute - unique per dog
        self.breed = breed
        self.age = age


rex = Dog("Rex", "Labrador", 3)
bella = Dog("Bella", "Poodle", 5)

print(rex.species)    # Canine
print(bella.species)  # Canine  -- shared value
print(rex.name)        # Rex     -- rex's own value
print(bella.name)      # Bella   -- bella's own, different value`}
        />

        <div className="mini-grid">
          <div className="mini-card">
            <div className="mini-card-label">Instance attribute</div>
            <div className="mini-card-value">self.name = name</div>
          </div>
          <div className="mini-card">
            <div className="mini-card-label">Class attribute</div>
            <div className="mini-card-value">species = "Canine"</div>
          </div>
          <div className="mini-card">
            <div className="mini-card-label">Read a property</div>
            <div className="mini-card-value">print(rex.name)</div>
          </div>
        </div>

        <Callout type="warning" title="Common Mistake">
          <p>
            Writing <code>name = name</code> inside <code>__init__</code> (without{" "}
            <code>self.</code>) does not create a usable property &mdash; it just creates a
            temporary local variable that disappears once the method finishes. Always write{" "}
            <code>self.name = name</code> to attach the value to the object itself.
          </p>
        </Callout>

        <Callout type="try" title="Try It Yourself">
          <p>
            Add a new property called <code>is_hungry</code> to the <code>Dog</code> class,
            starting as <code>True</code> for every new dog. Then write a line of code that
            changes <code>rex.is_hungry</code> to <code>False</code> and prints it to confirm the
            change.
          </p>
        </Callout>
      </section>

      <Quiz storageKey="quiz-properties" title="Properties &mdash; Knowledge Check" questions={propertiesQuiz} />

      <div className="topic-nav">
        <button className="topic-nav-link" onClick={() => onNavigate("methods")}>
          <span className="topic-nav-link-dir">&larr; Previous section</span>
          <span className="topic-nav-link-title">Methods</span>
        </button>
        <button className="topic-nav-link align-right" onClick={() => onNavigate("home")}>
          <span className="topic-nav-link-dir">Finished &rarr;</span>
          <span className="topic-nav-link-title">Back to Overview</span>
        </button>
      </div>
    </div>
  );
}
