import BrandMark from "./brand-mark";

export default function AuthBrand() {
  return (
    <div className="brand-panel auth-brand">
      <BrandMark />
      <div className="auth-brand-heading">Fresh food.<br /><span>Good roots.</span></div>
      <svg className="botanical-art" viewBox="0 0 400 320" fill="none" aria-hidden="true">
        <circle cx="200" cy="165" r="137" stroke="currentColor" strokeOpacity=".2" />
        <circle cx="200" cy="165" r="110" stroke="currentColor" strokeOpacity=".15" />
        <path d="M198 285C213 220 181 155 212 65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M202 211C124 222 96 173 100 135C167 129 207 159 202 211Z" fill="var(--color-sage)" />
        <path d="M200 169C265 178 303 131 291 91C229 91 197 121 200 169Z" fill="var(--color-sage-light)" />
        <path d="M203 117C149 112 142 77 151 49C195 52 215 79 203 117Z" fill="var(--color-fresh)" />
        <path d="M199 212L124 158M202 167L267 115M204 116L164 66" stroke="var(--color-forest)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="302" cy="238" r="15" fill="#cfb49b" />
        <path d="M83 78h18M92 69v18M302 39h12M308 33v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
