#!/usr/bin/env python3
"""Make the messy practice file for Week 1 from the PaySim CSV.

STOP: if you are doing Week 1, run this without reading it. Finding the problems is the exercise.
    python3 corrupt_paysim.py <paysim.csv> <messy_1m.csv>
Same input gives the same output. The input file is never changed.
"""
import csv, os, random, sys

COLS = ["step", "type", "amount", "nameOrig", "oldbalanceOrg", "newbalanceOrig", "nameDest",
        "oldbalanceDest", "newbalanceDest", "isFraud", "isFlaggedFraud"]


def corrupt(src, dst, limit=1_000_000, seed=7):
    if os.path.exists(dst) and os.path.samefile(src, dst):
        sys.exit("Input and output are the same file.")
    r, n = random.Random(seed), 0
    with open(src, newline="") as f, open(dst, "w", newline="") as g:
        rows, out = csv.reader(f), csv.writer(g)
        if next(rows, None) != COLS:
            sys.exit("This does not look like the PaySim file: the column names differ.")
        out.writerow(COLS)
        # ponytail: first 1M rows, so time stays continuous for the 24-step windows; sample by receiver if later steps are needed
        for row in rows:
            if n >= limit:
                break
            p = r.random()
            if p < 0.010: row[2] = "$" + format(float(row[2]), ",.2f")
            elif p < 0.018: row[2] = ""
            elif p < 0.021: row[2] = "-" + row[2]
            elif p < 0.022: row[2] = str(float(row[2]) * 100)
            p = r.random()
            if p < 0.02: row[1] = row[1].lower()
            elif p < 0.03: row[1] = row[1].replace("_", " ")
            elif p < 0.035: row[1] = ""
            if r.random() < 0.01: row[6] = " " + row[6] + " "
            if r.random() < 0.004: row[6] = "unknown"
            if r.random() < 0.006: row[7] = "N/A"
            if r.random() < 0.003: row[0] = "step " + row[0]
            out.writerow(row); n += 1
            if n < limit and r.random() < 0.012: out.writerow(row); n += 1
    return n


def demo():
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        a, b, c = (os.path.join(d, x) for x in "abc")
        with open(a, "w", newline="") as f:
            w = csv.writer(f); w.writerow(COLS)
            for i in range(20000): w.writerow([1 + i // 500, "CASH_OUT", "120.5", f"C{i}", 0, 0, f"C{i % 99}", 0, 0, 0, 0])
        assert corrupt(a, b, 15000) == 15000 == corrupt(a, c, 15000)
        x = open(b).read()
        assert x == open(c).read() and x.count("\n") == 15001 and "$120.50" in x and len(set(x.split("\n"))) < 15001
    print("ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]: demo()
    elif len(sys.argv) != 3: sys.exit(__doc__)
    else: print(f"Wrote {corrupt(sys.argv[1], sys.argv[2]):,} rows to {sys.argv[2]}")
