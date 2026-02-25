import Button from "./ui/Button";
import Image from "./Image";
import { txtSlicer } from "../utils/functions";
import type { IProduct } from "../interfaces";
import CircleColor from "./CircleColor";

interface IProps {
  product: IProduct;
  setProductToEdit: (product: IProduct) => void;
  openEditModal: () => void;
  index: number;
  setproductToEditIndex: (value: number) => void;
  openConfirmModal: () => void;
}

const ProductCard = ({
  product,
  setProductToEdit,
  openEditModal,
  setproductToEditIndex,
  index,
  openConfirmModal,
}: IProps) => {
  const { title, description, imageURL, price, category, colors } = product;
  // render circle color

  const renderProductColors = colors.map((color) => (
    <CircleColor key={color} color={color} />
  ));
  // console.log(renderProductColors);
  const onEdit = () => {
    setProductToEdit(product);
    console.log(product);
    openEditModal();
    setproductToEditIndex(index);
  };
  const onRemove = () => {
    setproductToEditIndex(index);
    openConfirmModal();
  };

  return (
    <div className="mx-auto max-w-sm md:mx-0 md:max-w-lg border rounded-md p-2 flex flex-col ">
      <Image
        imageUrl={imageURL}
        alt={title}
        className="rounded-md w-full h-36"
      />

      <h3>{title}</h3>
      <p>{txtSlicer(description)}</p>
      <div className="flex items-center space-x-1 flex-wrap my-4">
        {renderProductColors}
      </div>
      {/* <div className="flex items-center space-x-2 my-4">
        <span className="w-5 h-5 bg-amber-500 rounded-full cursor-pointer"></span>
        <span className="w-5 h-5 bg-blue-600 rounded-full cursor-pointer"></span>
        <span className="w-5 h-5 bg-emerald-600 rounded-full cursor-pointer"></span>
      </div> */}

      <div className="flex items-center justify-between">
        <span>${price}</span>

        <Image
          imageUrl={category.imageURL}
          alt={"test"}
          className="w-9 h-9 rounded-full object-bottom"
        />
      </div>

      <div className="flex items-center justify-between space-x-2">
        <Button
          className="bg-indigo-700 hover:bg-indigo-800 p-3"
          onClick={onEdit}
        >
          Edit
        </Button>
        <Button className="bg-[#c2344d] hover:bg-red-800 p-3" onClick={onRemove}>
          Delete
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
