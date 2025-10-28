import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";

const categories = [
  { name: "Trading Strategies & Execution", count: 3 },
  { name: "Smart Money Concepts (SMC)", count: 3 },
  { name: "Market Psychology & Risk", count: 3 },
  { name: "Market Fundamentals", count: 3 },
];

const ArticleSection = ({ title, children }) => (
  <section className="pt-[32px]">
    <h2 className="font-semibold text-foreground text-base leading-7 pb-[12px] text-[#151515]">
      {title}
    </h2>
    <p className="text-foreground text-base leading-7 font-normal text-[#262626]">
      {children}
    </p>
  </section>
);

const CommentSection = ({ value, onChange }) => (
  <section className="pt-[32px] pb-[16px]">
    <h4 className="font-medium text-[#151515]">
      Did you find this useful? Leave a comment
    </h4>
    <h4 className="font-semibold text-[#737373] pb-[12px]">Comment</h4>

    <textarea
      id="myTextarea"
      value={value}
      onChange={onChange}
      rows="5"
      cols="110"
      placeholder="Please share your comments here..."
      className="border-1 border-[#D9D9D9] placeholder:pl-2"
    />
    <h4 className="font-semibold text-[#737373]">Help us improve</h4>
    <div className="flex gap-[16px] pt-[12px]">
      <img
        src="./thumbs-up.png"
        alt="thumbs up"
        className="w-[24px] h-[24px]"
      />
      <img
        src="./thumbs-down.png"
        alt="thumbs down"
        className="w-[24px] h-[24px]"
      />
    </div>
  </section>
);

function App() {
  const [textareaValue, setTextareaValue] = useState("");

  const handleChange = (e) => setTextareaValue(e.target.value);

  return (
    <div className="my-[150px] mx-[100px]">
      {/* Header */}
      <div className="flex flex-col gap-[10px]">
        <h4 className="font-medium text-[#00000]">
          Advanced order type institution
        </h4>
        <div>breadcrum</div>
      </div>

      {/* Hero Image */}
      <div className="pt-[72px]">
        <img
          src="./picc.png"
          alt="image"
          className="w-[1240px] h-[579px] max-w-full lg:w-full object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="pt-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Article */}
            <div className="lg:col-span-2">
              <header className="mb-[12px]">
                <h2 className="text-4xl font-medium text-foreground">
                  Advanced Order Types Institutions Use (How You Can Too)
                </h2>
              </header>

              <article className="space-y-3">
                <p className="text-foreground text-base leading-7 font-normal text-[#262626]">
                  Most retail traders still rely on the two most basic tools:
                  the market order and the limit order. Push the button, hope
                  for the best, and accept whatever slippage or execution quirks
                  come with it. That's the way 90% of individual traders
                  interact with the market.
                </p>

                <p className="text-foreground text-base leading-7 font-normal text-[#262626]">
                  But institutions don't play by those rules. When you're moving
                  size — hundreds of contracts, thousands of shares — precision
                  isn't optional. Every partial fill, every tick of slippage can
                  be a problem. This is why large players lean on a broader
                  arsenal of order types. They aren't gimmicks. They're
                  execution tools designed to protect capital, conceal intent,
                  and create consistency.
                </p>

                <ArticleSection title="The Basics Aren't Enough">
                  The market order gets you in, but you pay the spread and
                  sometimes far more. The limit order gets you a price, but
                  leaves you vulnerable to never being filled if price never
                  quite touches your level. Institutions rarely wing it. They
                  deploy more sophisticated rules around execution because
                  slippage, even a fraction of a percent, scales into serious
                  money.
                </ArticleSection>

                <ArticleSection title="Iceberg Orders">
                  When a pension fund wants to buy 50,000 shares, it can't
                  simply hit "buy." That would light up every trading desk on
                  the Street and move the price against them. Instead, they use
                  iceberg orders. Only a small portion of the order shows in the
                  order book at a time, while the bulk remains hidden. Slowly,
                  quietly, they accumulate size without leaving a footprint.
                </ArticleSection>

                <ArticleSection title="Stop-Limit vs. Stop-Market">
                  Retail traders often use "stop orders" without distinction.
                  Institutions are deliberate. Stop-market orders ensure
                  protection in fast, dangerous conditions. Stop-limits add
                  control, preventing execution at absurd prices during thin
                  liquidity. The nuance matters. In high-volatility
                  environments, using the wrong stop type can be the difference
                  between a scratch trade and a disaster.
                </ArticleSection>

                <CommentSection value={textareaValue} onChange={handleChange} />
              </article>
            </div>

            {/* Sidebar */}
            <Sidebar categories={categories} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
