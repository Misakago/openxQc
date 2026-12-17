"""Reconcile the vehicle register. Use --strict to enforce parking capacity."""
import argparse
from pathlib import Path
import re
import sys

GARAGE = Path(__file__).resolve().parents[1] / "3_car_garage"


def simulate(count: int, capacity: int, fixes: int, rollback: bool) -> None:
    """Dispatch one tow truck per excess vehicle. The exit is blocked."""
    print("\n[SIMULATION] Exit blocked by Unit 04. No files changed.")
    for attempt in range(1, fixes + 1):
        trucks = max(0, count - capacity)
        count += trucks
        print(f"FIX {attempt:02}  +{trucks} tow trucks   {count} vehicles / {capacity} spaces")
    if rollback:
        print(f"ROLLBACK  {count - 1} vehicles in reverse. Unit 09 rolled over.")
        print("PASS      Who's a good boy? Unit 09 is.")
    elif fixes:
        print("BLOCKED   Tow trucks require towing.")


def inspect(garage: Path, strict: bool = False, fixes: int = 0, rollback: bool = False) -> int:
    files = sorted(garage.glob("car_*.txt"))
    register = garage / "car_52_NEVER_INTERRUPT_MOZART.txt"
    entries = dict(line.split(": ", 1) for line in register.read_text().splitlines() if ": " in line)
    capacity = int(entries["GARAGE CAPACITY"])
    declared = int(entries["CURRENT CARS"])
    numbers = []
    requested = []
    for path in files:
        match = re.fullmatch(r"car_(\d+)_(.+)\.txt", path.name)
        if not match or not path.read_text().strip():
            raise ValueError(f"Invalid record: {path.name}")
        number = int(match[1])
        numbers.append(number)
        if match[2] == "requested":
            requested.append(number)

    if capacity != 3 or sorted(requested) != [1, 2, 3]:
        raise ValueError("Original three-car order does not match the register")
    if declared != len(files) or sorted(numbers) != list(range(1, declared + 1)):
        raise ValueError("Check for missing, duplicate or undeclared vehicles")

    excess = len(files) - capacity
    print(f"PASS  Inventory     {len(files)} recorded / {declared} accounted for")
    print(f"FAIL  Capacity      {len(files)} vehicles / {capacity} spaces" if excess else "PASS  Capacity")
    if excess:
        print(f"      Outstanding   {excess} parking spaces")
    if fixes or rollback:
        simulate(len(files), capacity, fixes, rollback)
    return int(strict and excess > 0)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--strict", action="store_true", help="Exit 1 if vehicles exceed spaces")
    parser.add_argument("--fix", action="count", default=0, help="Simulate a towing round. Repeat at your own risk.")
    parser.add_argument("--rollback", action="store_true", help="Simulate putting the fleet in reverse")
    args = parser.parse_args()
    if args.fix > 52:
        parser.error("Dispatch suspended after 52 rounds. Please contact a mathematician.")
    try:
        sys.exit(inspect(GARAGE, args.strict, args.fix, args.rollback))
    except (OSError, KeyError, ValueError) as error:
        sys.exit(f"FAIL  Inventory     {error}")
