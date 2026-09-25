import { IconButton, Popover } from "@mui/material";
import InsertEmoticonOutlinedIcon from "@mui/icons-material/InsertEmoticonOutlined";
import EmojiPicker from "emoji-picker-react";

const EmojiPickerButton = ({ anchorEl, onOpen, onClose, onEmojiSelect }) => {
  const open = Boolean(anchorEl);

  return (
    <>
      <IconButton onClick={onOpen}>
        <InsertEmoticonOutlinedIcon />
      </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={onClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <EmojiPicker onEmojiClick={onEmojiSelect} />
      </Popover>
    </>
  );
};

export default EmojiPickerButton;
