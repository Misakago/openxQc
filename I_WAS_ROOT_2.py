#!/usr/bin/env python3
"""An Irrational Apology — Voice-to-Text Hall of Fame."""
import math

SPOKEN = "Hey, I'm sorry, I was rude to you."
TRANSCRIBED = "I was root 2."

print(f'Spoken @ 340 WPM : "{SPOKEN}"')
print(f'ASR Transcribed  : "{TRANSCRIBED}"')
print(f'Exact Value      : √2 = {math.sqrt(2):.16f}...')
print('1.5s later       : "Work faster." (Transcribed with 100.00% accuracy)')
