// import { useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import { Box, Typography, IconButton } from "@mui/material";

// const SortableImage = ({
//   id,
//   file,
//   index,
//   propertyImages,
//   setPropertyImages,
//   setValue,
// }) => {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//   } = useSortable({
//     id,
//   });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//   };

//   // Image source for existing and new images
//   const imageSrc = file.isExisting
//     ? file.url
//     : URL.createObjectURL(file.file);

//   // const imageSrc =
//   // file.file instanceof File
//   //   ? URL.createObjectURL(file.file)
//   //   : file.url;


//   // const imageSrc = file.url;

//   return (
//     <Box
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       {...listeners}
//       sx={{
//         position: "relative",
//         width: 70,
//         cursor: "grab",
//       }}
//     >
//       <Box
//         component="img"
//         src={imageSrc}
//         alt={file.name}
//         sx={{
//           width: 70,
//           height: 70,
//           borderRadius: 1,
//           border: "1px solid #ddd",
//           objectFit: "cover",
//         }}
//       />

//       <IconButton
//         size="small"
//         onClick={() => {
//           const updated = propertyImages.filter((_, i) => i !== index);

//           setPropertyImages(updated);

//           setValue("property_image", updated, {
//             shouldValidate: true,
//           });
//         }}
//         sx={{
//           position: "absolute",
//           top: -8,
//           right: -8,
//           width: 20,
//           height: 20,
//           bgcolor: "error.main",
//           color: "#fff",
//         }}
//       >
//         ✕
//       </IconButton>

//       <Typography
//         variant="caption"
//         sx={{
//           display: "block",
//           mt: 0.5,
//           width: 70,
//           overflow: "hidden",
//           textOverflow: "ellipsis",
//           whiteSpace: "nowrap",
//           textAlign: "center",
//           fontSize: 10,
//         }}
//         title={file.name}
//       >
//         {file.name}
//       </Typography>
//     </Box>
//   );
// };

// export default SortableImage;








import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Box, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const SortableImage = ({
  id,
  file,
  index,
  propertyImages,
  setPropertyImages,
  setValue,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const imageSrc = file.url;

  const handleRemove = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const updated = propertyImages.filter((item) => item.id !== id);

    setPropertyImages(updated);

    setValue("property_image", updated, {
      shouldValidate: true,
    });

    // Free preview memory for newly added images
    if (!file.isExisting && file.url) {
      URL.revokeObjectURL(file.url);
    }
  };

  return (
    <Box
      ref={setNodeRef}
      style={style}
      sx={{
        position: "relative",
        width: 70,
      }}
    >
      {/* Drag Handle */}
      <Box
        component="img"
        src={imageSrc}
        alt={file.name}
        {...attributes}
        {...listeners}
        sx={{
          width: 70,
          height: 70,
          borderRadius: 1,
          border: "1px solid #ddd",
          objectFit: "cover",
          cursor: "grab",
          userSelect: "none",
          WebkitUserDrag: "none",
        }}
      />

      {/* Delete Button */}
      <IconButton
        size="small"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onClick={handleRemove}
        sx={{
          position: "absolute",
          top: -8,
          right: -8,
          width: 20,
          height: 20,
          bgcolor: "error.main",
          color: "#fff",
          zIndex: 1000,
          "&:hover": {
            bgcolor: "error.dark",
          },
        }}
      >
        <CloseIcon sx={{ fontSize: 12 }} />
      </IconButton>

      <Typography
        variant="caption"
        sx={{
          display: "block",
          mt: 0.5,
          width: 70,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          textAlign: "center",
          fontSize: 10,
        }}
        title={file.name}
      >
        {file.name}
      </Typography>
    </Box>
  );
};

export default SortableImage;