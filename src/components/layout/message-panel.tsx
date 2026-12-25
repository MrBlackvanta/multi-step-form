export default function MessagePanel({
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className="flex flex-col items-center justify-center text-center max-lg:mx-auto max-lg:-mt-18.25 max-lg:mb-6 max-lg:min-h-100 max-lg:w-[calc(100%-2rem)] max-lg:max-w-132.5 max-lg:rounded-panel max-lg:v-card max-lg:p-6 sm:max-lg:min-h-135 sm:max-lg:px-10 lg:ml-25 lg:w-112.5"
      {...props}
    >
      {children}
    </section>
  );
}
