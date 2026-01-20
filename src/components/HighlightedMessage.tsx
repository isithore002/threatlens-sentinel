import { SuspiciousPhrase } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface HighlightedMessageProps {
  message: string;
  suspiciousPhrases: SuspiciousPhrase[];
}

export function HighlightedMessage({ message, suspiciousPhrases }: HighlightedMessageProps) {
  if (suspiciousPhrases.length === 0) {
    return <span>{message}</span>;
  }

  // Sort phrases by start index
  const sortedPhrases = [...suspiciousPhrases].sort((a, b) => a.startIndex - b.startIndex);

  // Build highlighted segments
  const segments: { text: string; isHighlighted: boolean; reason?: string }[] = [];
  let lastIndex = 0;

  sortedPhrases.forEach((phrase) => {
    // Add non-highlighted text before this phrase
    if (phrase.startIndex > lastIndex) {
      segments.push({
        text: message.substring(lastIndex, phrase.startIndex),
        isHighlighted: false,
      });
    }

    // Add highlighted phrase
    segments.push({
      text: message.substring(phrase.startIndex, phrase.endIndex),
      isHighlighted: true,
      reason: phrase.reason,
    });

    lastIndex = phrase.endIndex;
  });

  // Add remaining text
  if (lastIndex < message.length) {
    segments.push({
      text: message.substring(lastIndex),
      isHighlighted: false,
    });
  }

  return (
    <span>
      {segments.map((segment, index) => (
        segment.isHighlighted ? (
          <span
            key={index}
            className={cn(
              "relative inline-block px-1 py-0.5 mx-0.5 rounded",
              "bg-neon-red/20 text-neon-red font-semibold",
              "border-b-2 border-neon-red/50",
              "cursor-help"
            )}
            title={segment.reason}
            style={{
              textShadow: '0 0 10px hsl(var(--neon-red) / 0.3)',
            }}
          >
            {segment.text}
          </span>
        ) : (
          <span key={index}>{segment.text}</span>
        )
      ))}
    </span>
  );
}
