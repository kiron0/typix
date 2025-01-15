interface WordsContainerProps {
  children: React.ReactNode;
}

export default function WordsContainer({ children }: WordsContainerProps) {
  return (
    <div className="relative mt-3 max-w-2xl break-all px-4 text-3xl leading-relaxed md:px-0">
      {children}
    </div>
  );
}
