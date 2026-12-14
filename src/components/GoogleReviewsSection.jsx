import { motion } from "framer-motion";
import { Star } from "lucide-react";

function GoogleGLogo({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
        fill="#EA4335"
      />
    </svg>
  );
}

const REVIEWS = [
  {
    name: "Srinivas Rao",
    treatment: "Root Canal Treatment",
    time: "2 weeks ago",
    bg: "bg-[#D8ECFF]",
    quote:
      "Completely painless root canal experience! Dr. Javeed explained every step patiently and the clinic is spotless and modern.",
  },
  {
    name: "Lakshmi Prasanna",
    treatment: "Braces & Alignment",
    time: "1 month ago",
    bg: "bg-[#FAF7F0]",
    quote:
      "Best dental clinic in Kandukur. My daughter felt so comfortable during her braces checkups, and the staff is very polite.",
  },
  {
    name: "Venkateswarlu K.",
    treatment: "Dental Implants",
    time: "3 weeks ago",
    bg: "bg-[#D8F3EC]",
    quote:
      "Got my dental implant done here. Very neat procedure, zero pain, and transparent pricing. Highly recommend Babu Dental Clinic.",
  },
  {
    name: "Anitha Reddy",
    treatment: "Teeth Whitening",
    time: "1 month ago",
    bg: "bg-[#EDF6FF]",
    quote:
      "Amazing teeth whitening results in just one visit! Conveniently located near Pamur Bus Stand with zero waiting time.",
  },
  {
    name: "Ramesh Babu",
    treatment: "EHS / Health Card Care",
    time: "2 months ago",
    bg: "bg-[#FAF7F0]",
    quote:
      "Smooth process using our government health card. Doctors treated my family with great care and genuine hospitality.",
  },
  {
    name: "Kavitha M.",
    treatment: "Kids Dental Checkup",
    time: "3 weeks ago",
    bg: "bg-[#D8F3EC]",
    quote:
      "My son used to be scared of dentists, but the team here made him smile throughout his checkup. Very hygienic clinic.",
  },
];

export default function GoogleReviewsSection() {
  return (
    <section id="reviews" className="w-full overflow-hidden bg-white py-3.5 sm:py-8">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <h2 className="text-3xl leading-[1.12] font-normal tracking-tight text-[#9CA3AF] sm:text-5xl lg:text-[52px]">
              Google <span className="font-medium text-[#111827]">Reviews</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-wrap items-center justify-between gap-4 lg:col-span-6 lg:justify-end"
          >
            {/* Google Rating Summary Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#FAF7F0] px-3.5 py-2 shadow-2xs sm:gap-3 sm:px-5 sm:py-3">
              <GoogleGLogo className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-bold text-[#111827] sm:text-lg">4.9</span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 sm:h-4 sm:w-4" />
                    ))}
                  </div>
                </div>
                <p className="text-[10px] font-medium text-[#4B5563] sm:text-[11px]">
                  Verified Google Patient Reviews
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/search?q=babu+dental+clinic+kandukur+reviews"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#DF4D1B] px-4 py-2.5 text-[11px] font-semibold tracking-wider text-white shadow-md shadow-[#DF4D1B]/25 transition hover:bg-[#C94112] sm:px-6 sm:py-3 sm:text-xs"
            >
              VIEW ON GOOGLE
            </a>
          </motion.div>
        </div>
      </div>

      {/* Auto-Scrolling Reviews Track (pauses on hover) */}
      <div className="mt-4 w-full overflow-hidden pb-2 sm:mt-7 sm:pb-3">
        <div className="animate-treatments-scroll flex gap-3.5 pr-3.5 sm:gap-5 sm:pr-5">
          {[...REVIEWS, ...REVIEWS].map((review, idx) => (
            <motion.article
              key={`${review.name}-${idx}`}
              whileHover={{ y: -4 }}
              className={`flex w-[240px] shrink-0 flex-col justify-between rounded-xl ${review.bg} p-4 shadow-xs transition-shadow hover:shadow-md sm:w-[340px] sm:p-6`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#2563EB] shadow-2xs sm:h-10 sm:w-10 sm:text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827] sm:text-[15px]">
                        {review.name}
                      </h3>
                      <p className="text-[10px] font-medium text-[#4B5563] sm:text-[11px]">
                        {review.treatment}
                      </p>
                    </div>
                  </div>
                  <GoogleGLogo className="h-4 w-4 shrink-0" />
                </div>

                <div className="mt-2.5 flex items-center gap-1 text-amber-400 sm:mt-3.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 sm:h-3.5 sm:w-3.5" />
                  ))}
                  <span className="ml-1.5 text-[10px] font-medium text-[#6B7280] sm:ml-2 sm:text-[11px]">
                    {review.time}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#1F2937] sm:mt-3 sm:text-[13.5px]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
