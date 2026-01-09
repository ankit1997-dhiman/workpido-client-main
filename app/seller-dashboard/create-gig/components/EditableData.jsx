import {
  Editable,
  EditableInput,
  EditablePreview,
  Text,
} from "@chakra-ui/react";
import { memo, useEffect, useState } from "react";

const EditableData = memo(({ defaultValue, onChange, isViewOnly }) => {
  const [value, setValue] = useState(defaultValue);

  // Sync external value changes
  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  if (isViewOnly) {
    return <Text>{defaultValue}</Text>;
  }

  return (
    <Editable
      value={value}
      onChange={setValue}
      onBlur={() => onChange?.(value)}
    >
      <EditablePreview w="full" />
      <EditableInput w="full" />
    </Editable>
  );
});

export default EditableData;
