---
name: cowsay
description: Run the cowsay script to display a message inside an ASCII cow speech bubble. Use when the user asks for cowsay, wants a cow to say something, or requests ASCII art messages.
---

# Cowsay

Display a message as ASCII art with a cow speech bubble.

## Usage

Run the script with bun:

```bash
bun scripts/cowsay.ts "Your message here"
```

If no message is provided, defaults to "Moo!".

## Example

```bash
bun scripts/cowsay.ts "Hello from Fractal!"
```

Output:

```
 ----------------------
< Hello from Fractal! >
 ----------------------
        \   ^__^
         \  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||
```
