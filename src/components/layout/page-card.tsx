type PageCardProps = {
  children: React.ReactNode;
};

export default function PageCard({ children }: PageCardProps) {
  return (
    <main className="flex grow flex-col sm:pb-6 lg:items-center lg:justify-center lg:pt-6">
      <div className="flex grow flex-col lg:min-h-150 lg:w-235 lg:grow-0 lg:flex-row lg:rounded-card lg:v-card lg:p-4">
        {children}
      </div>
    </main>
  );
}
