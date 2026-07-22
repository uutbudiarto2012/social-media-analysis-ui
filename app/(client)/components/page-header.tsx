import { Icon } from "@/components/icon";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  icon?: string
}
export default function PageHeader(props: PageHeaderProps) {
  return (
    <div className="h-[40vh] md:h-[30vh] pt-10 md:pt-20 relative overflow-hidden">
      <div className="absolute left-0 top-0 right-0 bottom-0 z-0 bg-linear-to-r from-sky-50 via-indigo-100/50 to-violet-50">
      </div>
      <div className="absolute top-0 h-20 w-100 bg-violet-300 z-0 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 h-20 w-100 bg-violet-300 z-0 blur-3xl rounded-full"></div>
      <div className="h-full container mx-auto px-2 flex items-center justify-center relative z-10">
        <div className="max-w-xs md:max-w-sm lg:max-w-lg flex flex-col md:flex-row text-center md:text-start items-center gap-3">
          {props.icon && (
            <div>
              <Icon className="text-5xl" icon={props.icon} />
            </div>
          )}
          <div>
            {props.title && (
              <h1 className="text-xl md:text-3xl font-bold">{props.title}</h1>
            )}
            {props.subtitle && (
              <p className="text-sm md:text-base">{props.subtitle}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
