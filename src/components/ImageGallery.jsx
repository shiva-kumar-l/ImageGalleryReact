import ImageCard from "./ImageCard";

function ImageGallery() {
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      title: "Mountain Lake",
      description: "A beautiful lake surrounded by mountains.",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      title: "Sunny Beach",
      description: "Enjoy the peaceful view of the ocean and beach.",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      title: "Green Forest",
      description: "A calm and refreshing forest landscape.",
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      title: "Mountain Adventure",
      description: "Explore amazing mountains and natural scenery.",
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      title: "Beautiful Valley",
      description: "A stunning valley with breathtaking views.",
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
      title: "Snow Mountains",
      description: "Snow-covered mountains under a clear sky.",
    },
  ];

  return (
    <>
      <h1 className="gallery-title">Dynamic Image Gallery</h1>

      <div className="gallery">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>
    </>
  );
}

export default ImageGallery;