An algorithm is designed to solve an issue. However, there are many aspects to define a *good* algorithm.
Here, we will be looking at what are the characteristics of a good algorithm, and how to design a good one.

There are 5 characteristics to a good algorithm:
- Input - Takes in zero or more inputs to solve an issue.
- Output - Returns at least one or more outputs to solve an issue.
- Definite - How precise each step is (doesn't leave room for misinterpretation).
- Finite - If the algorithm ends (all good algorithms produce an output, and so, must end).
- Effectiveness - If each step is basic enough to be carried out.
The algorithm is the base solution of every problem, and a program is nothing without the algorithm.

Earlier, we saw that the purpose of an algorithm is to solve an issue. Now, we see that the program is unnecessary if the algorithm doesn't work.
So, all programs are nothing without an algorithm (given that the program is made to solve an issue).

## IPO Model
The IPO Model (if you've used ELM lang, or anything similar, you'd be familiar with this concept) is a model, where an algorithm always takes in an input, processes it, and returns an output.
- Input - What data the algorithm needs to do it's thing
- Process - What happens to the data
- Output - What the algorithm produces

## Common Pitfalls
Every programmer has to look out for these issues, and beginner programmers may not notice these:
- Edge Cases - One of the most common places where programmers mess up, is edge cases. For example, take this code: `if (weight <= 66) { .. }`. Weight cannot be below zero for a person, so those kind of edge cases must be dealt with accordingly.
- Infinite Loops - When an algorithm doesn't have a clear end, it will loop forever. This must be guarded against.
- Input Validation - The input the user may enter **MUST** be checked for mistakes, as not all inputs are 100% safe.
- Skipping Validation - While it's easier during programming, it's awful when inputs don't have a guard rail on real platforms.

## Representing Algorithms
Before writing code for an algorithm, it pays off to design, represent and check it for any holes before implementation. As writing code and changing it later is expensive, in comparison to designing it using pre-defined methods, and implementing it later.

What I meant by pre-defined methods, is that, the old people have already figured out the proper ways to represent an algorithm without writing a single line of code, and we can use that framework to build our own algorithms.

There are many ways to do so, and we'll cover them all. Here's an overview of an algorithm which calculates the total cost for training and coaching costs for North Sussex Judo:
- Starts.
- Ask user for training plan, coaching hours and competitions entered.
- Work out the weekly fee.
- Multiply by 4 for the monthly fee.
- Multiply coaching hours by £ 9.50 to get the coaching cost.
- Sum the plan cost and coaching cost.
- Display total.
- End.

The way I represented it up there is just plain English. Yes, that can be considered an actual representation of an algorithm.
Other ways do exist, such as:
- Plain English - Like we saw earlier, if used right, can be useful.
- Flowcharts - Uses a bunch of shapes and text to give you a high level overview of an algorithm.
- Pseudocode - Uses code-like instructions, and is much easier to implement in code.

### Flowcharts
Why? Well, it's easier to get a basic overview of how data is travelling in said algorithm, how it's processed, etc.

![![Units/1 Programming/#*Table1]]
There are standard symbols, which is widely used and accepted as normal:
```mermaid
flowchart TD
	Terminator([Start / Stop])
	Process[Process]
	Input[/Input/]
```
```mermaid
flowchart LR
	Decision{Decision}
	Connector((Connector))
	Decision -->|Flow Line| Connector
```

When flowcharts don't exactly have a proper structure, you'd be surprised by how many rules a *good* flowchart has to follow. Here are the rules:
- Must have one start terminator; Can have any number of stop terminators.
- Every symbol except `Decision` must have one input and one output (the flow line above is only for demonstration purposes).
- A decision always has two exits, and both must be labelled `Yes / No` (Boolean).
- Flow lines generally runs from top to bottom (decisions branch sideways and go downwards).
- Words in the shapes must be small, but descriptive. For longer explanations, use a caption.

### Pseudocode
This was a pain in school, but it's real T-T. Pseudocode is more similar to code than English, uses terms like `INPUT`, `OUTPUT`, `IF / THEN`, `IF / THEN / ELSE`, `WHILE`, `FOR`, and more. The best part about pseudocode is that it doesn't have a proper syntax.

While pseudocode doesn't have a proper syntax, it does have guidelines.
![![Units/1 Programming/#*Table2]]

### Choosing a Representation
You might be confused as to which representation to choose when, and here's YET ANOTHER TABLE that explains it.
![![Units/1 Programming/#*Table3]]

## Control Structures
Control structures are type of keywords / statements that control the flow of the program. What to do next is controlled using control structures. Here's a list of all the structures:
- Sequential - Step by step order, doesn't really change anything. No keywords.
- Selection - Makes a decision, `IF` something should happen. Changes the course of what'll happen next.
- Iteration - Repeats code within it for a number of times. `WHILE` & `FOR` are frequently used.

#Programming
