
const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75" />
    <path d="M3 6.75l8.25 6.75 8.25-6.75" />
  </svg>
);

const NewsLetter = () => {
  return (
    <section>
      <div className="max-w-2xl mx-auto text-center">
        <div>
          <MailIcon className="h-8 w-8 text-app-green m-center" strokeWidth={1.5} />
        </div>
        <h2 className="text-3xl font-semibold text-app-green mb-4
        ">Subscribe to our Newsletter</h2>
        <p className="text-app-text-light mb-8 text-base">Get weekly updates on 
            fresh produce, seasonal offers, and exclusive discounts ridght to your inbox.
        </p>
        <form onSubmit={(e)=>e.preventDefault()}
        className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" required
            className="flex-1 px-5 py-3.5 rounded-xl border border-app-border
            focus:border-app-green focus:ring bg-white text-sm transition-all" />

            <button type="submit" 
            className="px-8 py-3.5 bg-app-green
            text-white font-semibold rounded-xl hover:bg-app-green-light
            transition-colors shadow-sm whitespace-nowrap active:scale-[0.98]">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default NewsLetter;