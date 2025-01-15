interface WordsContainerProps {
  children: React.ReactNode;
}

export default function WordsContainer({ children }: WordsContainerProps) {
  return (
    <div className="relative mt-3 max-w-2xl break-all px-4 text-lg leading-relaxed sm:text-xl md:px-0 md:text-2xl lg:text-3xl">
      {children}
    </div>
  );
}
