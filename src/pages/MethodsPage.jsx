import CodeBlock from "../components/CodeBlock.jsx";
import Callout from "../components/Callout.jsx";
import Quiz from "../components/Quiz.jsx";
import { methodsQuiz } from "../data/quizzes.js";
import "./Pages.css";

export default function MethodsPage({ onNavigate }) {
  return (
    <div className="page container">
      <div className="page-hero">
        <div className="page-hero-eyebrow">
          <span className="page-hero-badge">Section 3 of 4</span>
          <span className="eyebrow">Core Concept</span>
        </div>
        <h1>Methods</h1>
        <p className="page-hero-sub">
          Objects don't just store information &mdash; they can also do things. The actions an
          object can perform are called its methods.
        </p>
      </div>

      <section className="page-section prose">
        <h2><span className="page-section-tag">Abstract Concept</span> What Is a Method?</h2>
        <p>
          A <strong>method</strong> is an action or behaviour that belongs to an object. If
          properties are the <em>nouns</em> describing what an object has, methods are the{" "}
          <em>verbs</em> describing what it can do. A class defines which methods its instances
          will be able to perform, in the same way it defines their properties.
        </p>

        <Callout type="analogy" title="Analogy: What the House Can Do">
          <p>
            Imagine the blueprint also describes things the finished house can <em>do</em>: its
            front door can <strong>open</strong> and <strong>lock</strong>, its heating system
            can <strong>turn on</strong>. These actions belong to the house and usually affect
            or depend on the house's own details &mdash; locking "the front door" only makes
            sense in relation to that specific house.
          </p>
          <p>Those actions are the equivalent of <strong>methods</strong> in programming.</p>
        </Callout>

        <div className="definition-card">
          <div className="definition-card-label">Working Definition</div>
          <p>
            A method is a block of code, defined inside a class, that describes something its
            objects can do &mdash; often by reading or changing that object's own properties.
          </p>
        </div>

        <p>
          In the <code>Student</code> class example, useful methods might include{" "}
          <code>enrol_on_course()</code> or <code>calculate_average_grade()</code>. These are
          actions tied to a particular student &mdash; calculating "the average grade" only
          makes sense for one specific student's own list of grades.
        </p>
      </section>

      <section className="page-section prose">
        <h2><span className="page-section-tag tag-python">In Python</span> Defining and Calling Methods</h2>
        <p>
          A method is written using the same <code>def</code> keyword as a normal function, but
          it is placed <em>inside</em> a class. Every normal method must take <code>self</code>{" "}
          as its first parameter &mdash; Python passes this in automatically, and it represents
          whichever instance the method was called on.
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

    def have_birthday(self):
        self.age = self.age + 1
        return f"{self.name} is now {self.age} years old."`}
        />

        <p>
          A method is called using dot notation on a specific instance: <code>object.method()</code>.
          Python automatically supplies that instance as <code>self</code> &mdash; you never
          type <code>self</code> yourself when calling a method.
        </p>

        <CodeBlock
          filename="dog.py"
          code={`rex = Dog("Rex", "Labrador", 3)

print(rex.bark())           # Rex says Woof!
print(rex.have_birthday())  # Rex is now 4 years old.
print(rex.age)              # 4`}
        />

        <p>
          Notice that <code>have_birthday</code> changed <code>rex</code>'s own <code>age</code>{" "}
          property using <code>self.age</code>. This is one of the main jobs of a method: reading
          and updating the data that belongs to its own object. A method can also accept extra
          parameters of its own, in addition to <code>self</code>:
        </p>

        <CodeBlock
          filename="dog.py"
          code={`class Dog:
    # ...existing code...

    def rename(self, new_name):
        self.name = new_name
        return f"The dog is now called {self.name}."


rex.rename("Max")
print(rex.name)  # Max`}
        />

        <Callout type="warning" title="Common Mistake">
          <p>
            Forgetting to include <code>self</code> as the first parameter is one of the most
            common beginner errors. Without it, Python has nowhere to put the instance it
            automatically passes in, and calling the method raises a <code>TypeError</code>.
          </p>
        </Callout>

        <Callout type="try" title="Try It Yourself">
          <p>
            Add a method called <code>describe</code> to the <code>Dog</code> class that returns
            a sentence combining the dog's name, breed and age, e.g. "Rex is a 3-year-old
            Labrador." Call it on one of your instances.
          </p>
        </Callout>
      </section>

      <Quiz storageKey="quiz-methods" title="Methods &mdash; Knowledge Check" questions={methodsQuiz} />

      <div className="topic-nav">
        <button className="topic-nav-link" onClick={() => onNavigate("instances")}>
          <span className="topic-nav-link-dir">&larr; Previous section</span>
          <span className="topic-nav-link-title">Instances</span>
        </button>
        <button className="topic-nav-link align-right" onClick={() => onNavigate("properties")}>
          <span className="topic-nav-link-dir">Next section &rarr;</span>
          <span className="topic-nav-link-title">Properties</span>
        </button>
      </div>
    </div>
  );
}
