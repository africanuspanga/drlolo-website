import { IconBriefcase } from "@tabler/icons-react";

const CVCHAPCHAP_URL = "https://www.cvchapchap.com";

export function CareersSection() {
  return (
    <section className="bg-white pb-16 lg:pb-20" aria-labelledby="careers-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 rounded-2xl border border-[#c9a24d]/20 bg-[#f7f3ea] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2d6933] text-white">
            <IconBriefcase size={22} aria-hidden />
          </div>
          <div>
            <h2 id="careers-heading" className="mb-1.5 text-lg font-semibold text-[#1f4a24]">
              Careers at Dr Lolo Cosmetics
            </h2>
            <p className="text-sm leading-relaxed text-[#5a7a5e]">
              All official{" "}
              {/* Dofollow link: reads as plain text, underline appears on hover */}
              <a
                href={CVCHAPCHAP_URL}
                target="_blank"
                rel="noopener"
                className="text-inherit no-underline decoration-[#c9a24d] underline-offset-2 hover:underline focus-visible:underline"
              >
                recruitment
              </a>{" "}
              and job vacancies at Dr Lolo Cosmetics are announced here on our official website.
              Please ignore job offers or requests for payment from any other source.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
