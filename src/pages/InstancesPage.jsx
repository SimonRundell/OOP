import CodeBlock from "../components/CodeBlock.jsx";
import Callout from "../components/Callout.jsx";
import Quiz from "../components/Quiz.jsx";
import { instancesQuiz } from "../data/quizzes.js";
import "./Pages.css";

export default function InstancesPage({ onNavigate }) {
  return (
    <div className="page container">
      <div className="page-hero">
        <div className="page-hero-eyebrow">
          <span className="page-hero-badge">Section 2 of 4</span>
          <span className="eyebrow">Core Concept</span>
        </div>
        <h1>Instances</h1>
        <p className="page-hero-sub">
          Once a class exists, it can be used to create real, working objects. Each of these
          objects is called an instance.
        </p>
      </div>

      <section className="page-section prose">
        <h2><span className="page-section-tag">Abstract Concept</span> What Is an Instance?</h2>
        <p>
          An <strong>instance</strong> (often just called an <strong>object</strong>) is one
          specific, real example created from a class. If the class is the design, the instance
          is the actual thing built using that design. A class can be used to create as many
          instances as the program needs, and each one exists independently of the others.
        </p>

        <Callout type="analogy" title="Analogy: Building the Houses">
          <p>
            Using the same architect's blueprint (the <code>class</code>), a construction
            company can build ten separate houses on ten different plots of land. Each house
            follows the same design &mdash; same number of bedrooms, same layout &mdash; but
            each one is a distinct, real building. Painting the front door of house number 3 red
            does not change house number 7.
          </p>
          <p>Each of those real houses is an <strong>instance</strong> of the blueprint.</p>
        </Callout>

        <div className="definition-card">
          <div className="definition-card-label">Working Definition</div>
          <p>
            Creating an instance is called <strong>instantiation</strong>. Every instance shares
            the structure defined by its class, but stores its own independent property values.
          </p>
        </div>

        <p>
          Going back to the <code>Student</code> class example: the class describes that every
          student has a name and a list of grades. An instance of that class would be one
          actual student &mdash; for example, a student named "Amelia" with her own specific
          grades. A second instance might represent "Josh", with a completely different name
          and set of grades, even though both were created from the exact same <code>Student</code>{" "}
          class.
        </p>
      </section>

      <section className="page-section prose">
        <h2><span className="page-section-tag tag-python">In Python</span> Creating Instances</h2>
        <p>
          To create an instance in Python, you write the class name followed by parentheses,
          exactly as if you were calling a function. Any values inside the parentheses are
          passed into the class's <code>__init__</code> method and used to set up that
          particular object.
        </p>

        <CodeBlock
          filename="dog.py"
          code={`class Dog:
    def __init__(self, name, breed, age):
        self.name = name
        self.breed = breed
        self.age = age

    def bark(self):
        return f"{self.name} says Woof!"


# Creating two separate instances of Dog
rex = Dog("Rex", "Labrador", 3)
bella = Dog("Bella", "Poodle", 5)

print(rex.name)    # Rex
print(bella.name)  # Bella`}
        />

        <p>
          Both <code>rex</code> and <code>bella</code> are instances of the same <code>Dog</code>{" "}
          class, but they are completely separate objects in memory, each holding its own
          values for <code>name</code>, <code>breed</code> and <code>age</code>. Changing one
          has no effect on the other.
        </p>

        <CodeBlock
          filename="dog.py"
          code={`rex.name = "Max"

print(rex.name)    # Max
print(bella.name)  # Bella  -- unaffected`}
        />

        <div className="mini-grid">
          <div className="mini-card">
            <div className="mini-card-label">Check the type</div>
            <div className="mini-card-value">type(rex)</div>
          </div>
          <div className="mini-card">
            <div className="mini-card-label">Check membership</div>
            <div className="mini-card-value">isinstance(rex, Dog)</div>
          </div>
          <div className="mini-card">
            <div className="mini-card-label">Unique identity</div>
            <div className="mini-card-value">id(rex)</div>
          </div>
        </div>

        <Callout type="warning" title="Common Mistake">
          <p>
            Beginners sometimes expect <code>rex == bella</code> to be <code>True</code> because
            they came from the same class. By default, Python treats every instance as a unique
            object, so this comparison returns <code>False</code> &mdash; even if, by
            coincidence, all of their property values matched.
          </p>
        </Callout>

        <Callout type="try" title="Try It Yourself">
          <p>
            Create a third instance of <code>Dog</code> for a dog of your own choosing. Print
            out all three dogs' names in one go, and then change just one of their{" "}
            <code>breed</code> properties to confirm the others stay the same.
          </p>
        </Callout>
      </section>

      <Quiz storageKey="quiz-instances" title="Instances &mdash; Knowledge Check" questions={instancesQuiz} />

      <div className="topic-nav">
        <button className="topic-nav-link" onClick={() => onNavigate("classes")}>
          <span className="topic-nav-link-dir">&larr; Previous section</span>
          <span className="topic-nav-link-title">Classes</span>
        </button>
        <button className="topic-nav-link align-right" onClick={() => onNavigate("methods")}>
          <span className="topic-nav-link-dir">Next section &rarr;</span>
          <span className="topic-nav-link-title">Methods</span>
        </button>
      </div>
    </div>
  );
}
