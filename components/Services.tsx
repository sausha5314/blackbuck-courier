import { SERVICES, type ServiceIconColor } from "@/lib/data";
import { ParcelIllustration } from "./ParcelIllustration";
import { ServiceIcon } from "./ServiceIcons";

const ICON_COLOR_CLASS: Record<ServiceIconColor, string> = {
  red: "text-[var(--red)]",
  light: "text-[#e8e8e6]",
  slate: "text-[var(--muted)]",
};

export function Services() {
  return (
    <section id="services" className="grid-paper py-[72px] max-[720px]:py-12">
      <div className="mx-auto max-w-[1120px] px-6 max-[640px]:px-4">
        <div>
          <h2 className="text-[clamp(34px,5vw,52px)]">
            Courier and freight services
          </h2>
          <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
          <p className="mt-0 mb-[34px] max-w-[430px] text-[var(--muted)]">
            From a single envelope to a full pallet. Choose the speed and
            vehicle that suits the job.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-[18px] max-[820px]:grid-cols-1">
          {SERVICES.map((service) => {
            const isDark = service.tone === "dark";
            return (
              <div
                key={service.title}
                data-animate="service"
                className={`min-h-[210px] border-t-[3px] px-6 pt-[26px] pb-[30px] shadow-[0_1px_0_var(--grid)] transition-[transform,box-shadow,border-color] duration-150 ease-out hover:-translate-y-[3px] hover:shadow-[0_8px_18px_rgba(0,0,0,.12)] ${
                  isDark
                    ? "border-[var(--dark)] bg-[var(--dark)] text-[var(--on-dark)] hover:border-t-[var(--red)]"
                    : "border-[var(--red)] bg-[var(--card)]"
                }`}
              >
                <ServiceIcon
                  title={service.title}
                  className={`mb-[22px] h-11 w-11 ${ICON_COLOR_CLASS[service.iconColor]}`}
                />
                <h3 className="mb-2 text-[26px]">{service.title}</h3>
                <p
                  className={`m-0 text-[14px] ${
                    isDark ? "text-[#d6d8d6]" : "text-[var(--muted)]"
                  }`}
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <ParcelIllustration />
      </div>
    </section>
  );
}
