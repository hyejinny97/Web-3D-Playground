import { memo, useCallback, useState } from "react";
import ControlGrid from "./ControlGrid";
import Switch from "@jinni-labs/ui/Switch";
import Text from "@jinni-labs/ui/Text";
import Box from "@jinni-labs/ui/Box";
import ButtonBase from "@jinni-labs/ui/ButtonBase";
import Backdrop from "@jinni-labs/ui/Backdrop";
import CancelIcon from "../icons/CancelIcon";
import Image from "../Image";
import type { TextureControlPropType } from "@/types/controlProps";

const TextureControl = ({
  label,
  imageUrl,
  value,
  onChange,
}: TextureControlPropType) => {
  const [open, setOpen] = useState<boolean>(false);

  const openImageViewer = () => {
    setOpen(true);
  };
  const closeImageViewer = () => {
    setOpen(false);
  };
  const onSwitchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.checked);
    },
    [onChange],
  );

  return (
    <>
      <ControlGrid>
        <Text className="typo-label-medium wrap-break-word select-none">
          {label}
        </Text>
        <ButtonBase onClick={openImageViewer} aria-label="Open image viewer">
          <Box className="col-span-1 h-8 overflow-hidden" outlined round="xs">
            <Image
              className="w-full h-full object-cover"
              url={imageUrl}
              alt={label}
            />
          </Box>
        </ButtonBase>
        <Switch
          className="col-span-1 justify-self-center"
          checked={value}
          onChange={onSwitchChange}
        />
      </ControlGrid>
      {open && (
        <Backdrop id="image viewer" className="z-4000!">
          <ButtonBase
            className="absolute! top-3 right-3"
            onClick={closeImageViewer}
            aria-label="Close image viewer"
          >
            <CancelIcon className="fill-white w-10 h-10" />
          </ButtonBase>
          <Image
            className="w-full h-full object-contain"
            url={imageUrl}
            alt={label}
          />
        </Backdrop>
      )}
    </>
  );
};

export default memo(TextureControl);
