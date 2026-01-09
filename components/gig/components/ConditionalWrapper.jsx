const { default: GigAccordion } = require("@/components/GigAccordion");

export const ConditionalWrapper = ({
  step,
  title,
  isDisabled,
  children,
  isEdit,
}) => {
  if (isEdit) return children;

  return (
    <GigAccordion step={step} title={title} isDisabled={isDisabled}>
      {children}
    </GigAccordion>
  );
};
