---
aliases:
  - Finite State Machine
  - Finite State Automata
  - Deterministic Finite Automata
  - Non-Deterministic Finite Automata
---
# Finite State Machine (FSM)
A Finite State Machine (FSM) is a diagram (sorta), and is used to define all the states in one program. There are two types: DFA (Deterministic Finite Automata) and NDFA (Non-Deterministic Finite Automata).

There are two ways to represent a FSM, one of which is a diagram, and the other a rather confusing (math looking) symbols and descriptions.

Here's the diagram symbols, and an example state machine constructed using it:

<div class="grid grid-cols-2 grid-rows-2 gap-5 max-w-2xl mx-auto p-5" style="display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(1, 1fr); gap: 20px; margin-left: auto; margin-right: auto; padding: 20px;">
	<div class="flex flex-col items-center justify-center text-center p-4" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 16px;">
		<img src="./state.png" alt="State Diagram" class="max-w-full h-auto mb-2.5" style="max-width: 100%; height: auto; margin-bottom: 10px; filter: invert(100%);" />
		<p class="text-[#777] m-0" style="color: #777; margin: 0;">
			<i>Fig 1.1. A state representation</i>
		</p>
	</div>
	
	<div class="flex flex-col items-center justify-center text-center p-4" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 16px;">
		<img src="./final_state.png" alt="Final State Diagram" class="max-w-full h-auto mb-2.5" style="max-width: 100%; height: auto; margin-bottom: 10px; filter: invert(100%);" />
		<p class="text-[#777] m-0" style="color: #777; margin: 0;">
			<i>Fig 1.2. A final state representation (must end either here or another one of these)</i>
		</p>
	</div>
	
	<div class="flex flex-col items-center justify-center text-center p-4" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 16px;">
		<img src="arrow.png" alt="Arrow Diagram" class="max-w-full h-auto mb-2.5" style="max-width: 100%; height: auto; margin-bottom: 10px; filter: invert(100%);" />
		<p class="text-[#777] m-0" style="color: #777; margin: 0;">
			<i>Fig 1.3. An arrow (generally called transition) to a state (can point to self). x represents an accepted character.</i>
		</p>
	</div>
</div>

<div style="justify-self: center;">
	<img alt="Example Finite State Machine" src="https://ds055uzetaobb.cloudfront.net/brioche/uploads/rHpmPKo6lq-fsm_prob1.png" style="filter: invert(100%);"/>
	<p style="color: #777"><i>Fig 2. An example FSM (DFA) constructed using symbols. Credit: brilliant.org</i></p>
</div>

## Deterministic Finite Automata (DFA)
A DFA is a type of finite state machine, where all the possible type of inputs must be dealt with.

The formulaic representation:
- `Q` - A finite set of states (how many circles there are)
- `Σ` - A set of finite non-empty input character (number of inputs)
- `δ` - A series of transition functions (think of it as a truth table to all possible outcomes)
- `q₀` - The starting state (from which state does the diagram start from)
- `F` - The set of accepting states (the double circle states; called "accepting" states)

The formulaic representation is referred to as "the description" (I thought words were used to describe..?). 

In a DFA, every state must have exactly one outgoing arrow for the number of characters in `Σ`.

## Non-Deterministic Finite Automata (NDFA)
A NDFA is another type of FSM, however, unlike a DFA, the NDFA doesn't force you to have one unique outgoing arrow for each input character from each state.

The formulaic representation mirrors the one of DFAs:
- `Q` - A finite set of states (how many circles there are)
- `Σ` - A set of finite non-empty input character (number of inputs)
- `δ` - A series of transition functions (uhh see explanation below)
- `q₀` - The starting state (from which state does the diagram start from)
- `F` - The set of accepting states (the double circle states; called "accepting" states)

The difference from a DFA here is the fact that the transition functions (kinda like a truth table) now allow you to have multiple endings. It isn't **deterministic**, it can have multiple outcomes.
Which also means, you don't need to have a transition state (outgoing arrow) for every character in `Σ`.

Oh and, another character is introduced in an NDFA is `ϵ`. It's called the null transition, it allows a machine to jump from one state to another without reading a character.

## Capabilities

In a situation where you might want to draw a FSM, you would need to assess the pros and cons of these two, and pick one to draw.
To prevent thinking later, just make it beforehand 😝
