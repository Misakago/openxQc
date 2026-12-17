"""Reconcile the vehicle register. Use --strict to enforce parking capacity."""
import argparse
from pathlib import Path
import re
import sys

GARAGE = Path(__file__).resolve().parents[1] / "3_car_garage"


def inspect(garage: Path, strict: bool = False) -> int:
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
    return int(strict and excess > 0)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--strict", action="store_true", help="Exit 1 if vehicles exceed spaces")
    try:
        sys.exit(inspect(GARAGE, parser.parse_args().strict))
    except (OSError, KeyError, ValueError) as error:
        sys.exit(f"FAIL  Inventory     {error}")
