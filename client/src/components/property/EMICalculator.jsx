import { useMemo, useState } from "react";
import { Calculator, IndianRupee } from "lucide-react";

function formatCurrency(value) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

function EMICalculator({ propertyPrice = 5000000 }) {
  const [loanAmount, setLoanAmount] = useState(
    Math.round(propertyPrice * 0.8)
  );

  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const calculation = useMemo(() => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    if (!principal || !annualRate || !years) {
      return {
        emi: 0,
        totalInterest: 0,
        totalPayment: 0,
      };
    }

    const monthlyRate = annualRate / 12 / 100;
    const numberOfPayments = years * 12;

    const emi =
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPayment = emi * numberOfPayments;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalInterest,
      totalPayment,
    };
  }, [loanAmount, interestRate, tenure]);

  const handleLoanAmountChange = (event) => {
    const value = Number(event.target.value);

    if (value >= 0) {
      setLoanAmount(value);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Header */}
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
            <Calculator size={19} />
          </div>

          <div>
            <h2 className="font-bold text-slate-950">
              EMI Calculator
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Estimate your monthly home loan payment
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-6">
          {/* Loan Amount */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="loanAmount"
                className="text-sm font-semibold text-slate-700"
              >
                Loan amount
              </label>

              <span className="text-sm font-bold text-slate-950">
                {formatCurrency(loanAmount)}
              </span>
            </div>

            <div className="relative">
              <IndianRupee
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="loanAmount"
                type="number"
                min="0"
                value={loanAmount}
                onChange={handleLoanAmountChange}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-4 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
              />
            </div>

            <input
              type="range"
              min="500000"
              max="50000000"
              step="100000"
              value={Math.min(
                Math.max(loanAmount, 500000),
                50000000
              )}
              onChange={(event) =>
                setLoanAmount(Number(event.target.value))
              }
              className="mt-3 w-full accent-slate-900"
            />
          </div>

          {/* Interest */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="interestRate"
                className="text-sm font-semibold text-slate-700"
              >
                Interest rate
              </label>

              <span className="text-sm font-bold text-slate-950">
                {interestRate}% p.a.
              </span>
            </div>

            <input
              id="interestRate"
              type="range"
              min="5"
              max="15"
              step="0.1"
              value={interestRate}
              onChange={(event) =>
                setInterestRate(Number(event.target.value))
              }
              className="w-full accent-slate-900"
            />

            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>5%</span>
              <span>15%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="tenure"
                className="text-sm font-semibold text-slate-700"
              >
                Loan tenure
              </label>

              <span className="text-sm font-bold text-slate-950">
                {tenure} years
              </span>
            </div>

            <input
              id="tenure"
              type="range"
              min="5"
              max="30"
              step="1"
              value={tenure}
              onChange={(event) =>
                setTenure(Number(event.target.value))
              }
              className="w-full accent-slate-900"
            />

            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>5 years</span>
              <span>30 years</span>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl bg-slate-950 p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Estimated monthly EMI
          </p>

          <p className="mt-3 text-4xl font-bold tracking-tight">
            {formatCurrency(calculation.emi)}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Based on the loan amount, interest rate and tenure above.
          </p>

          <div className="mt-8 space-y-4 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">
                Principal amount
              </span>

              <span className="font-semibold">
                {formatCurrency(loanAmount)}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">
                Total interest
              </span>

              <span className="font-semibold">
                {formatCurrency(calculation.totalInterest)}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-sm">
              <span className="text-slate-300">
                Total payment
              </span>

              <span className="font-bold">
                {formatCurrency(calculation.totalPayment)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-4">
        <p className="text-xs leading-5 text-slate-400">
          This calculator provides an estimate for informational
          purposes. Actual EMI may vary depending on the lender,
          processing fees and applicable interest rate.
        </p>
      </div>
    </div>
  );
}

export default EMICalculator;