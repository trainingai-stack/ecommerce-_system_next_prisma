import Image from 'next/image';

type ImageGridProps = {
  fileNames: string[];
};

const ImageGrid: React.FC<ImageGridProps> = ({ fileNames }) => {
  return (
    <div className="cluster">
      {fileNames.map((fileName) => (
        <div key={fileName}>
          <Image
            className="thumbnail"
            src={`/products/${fileName}`}
            alt={`Uploaded image: ${fileName}`}
            width={100}
            height={100}
            style={{
              height: 'auto',
              objectFit: 'cover'
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
