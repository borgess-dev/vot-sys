import { useState, useEffect } from 'react';
import { Button} from '@fluentui/react-components';
import { HexColorPicker } from 'react-colorful';
import { useColorPickerStyles } from '../../styles/colorPickerStyles';
import type { CustomColorPickerPropTypes } from '../../types/ColorPickerPropTypes';

export default function CustomColorPicker({
  color,
  onColorChange,
  onCancel,
}: CustomColorPickerPropTypes) {
  const styles = useColorPickerStyles();
  const [internalColor, setInternalColor] = useState(color);

  useEffect(() => {
    setInternalColor(color);
  }, [color]);

  const handleOkClick = () => {
    onColorChange(internalColor);
  };

  return (
    <div className={styles.root}>
      <HexColorPicker color={internalColor} onChange={setInternalColor} />

      <div className={styles.row}>
        <Button appearance="primary" onClick={handleOkClick}>
          Aplicar
        </Button>
        <Button onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </div>
  );
}