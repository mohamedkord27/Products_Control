import ProdcutCard from "./components/ProdcutCard";
import Modal from "./components/ui/Modal";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";
import { categories, colors, productList } from "./data";
import { formInputsList } from "./data";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Label } from "@headlessui/react";
import type { IProduct } from "./interfaces";
import { productValidation } from "./validation/productValidation";
import ErrorMessage from "./components/ErrorMessage";
import CircleColor from "./components/CircleColor";
import Select from "./components/ui/Select";
import { v4 as uuid } from "uuid";
import { ProductNameTypes } from "./types";
import toast, { Toaster } from "react-hot-toast";
import ConfirmModal from "./components/ui/ConfirmModal";

const App = () => {
  const defaultProductObject = {
    title: "",
    description: "",
    price: "",
    imageURL: "",
    category: {
      name: "",
      imageURL: "",
      id: "",
    },
    colors: [],
  };

  // state
  const [products, setProducts] = useState<IProduct[]>(productList);
  const [product, setProduct] = useState<IProduct>(defaultProductObject);
  const [productToEdit, setProductToEdit] =
    useState<IProduct>(defaultProductObject);
  const [productToEditIndex, setproductToEditIndex] = useState<number>(0);
  // const [selctedCategory, setSelctedCategory] = useState(categories[0]);

  console.log(productToEditIndex);
  const [erorrs, setErorrs] = useState({
    title: "",
    description: "",
    price: "",
    imageURL: "",
    colors: "",
  });
  // console.log("erorrs",erorrs)

  const [isOpen, setIsOpen] = useState(false);
  const [isOpenEditModal, setisOpenEditModal] = useState(false);
  const [isOpenConfirmModal, setisOpenConfirmModal] = useState(false);

  // set color modal
  const [tempColor, setTempColor] = useState<string[]>([]);

  // console.log(tempColor);

  // handler
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const openEditModal = () => setisOpenEditModal(true);
  const closeEdiModal = () => setisOpenEditModal(false);
  const openConfirmModal = () => setisOpenConfirmModal(true);
  const closeConfirmModal = () => setisOpenConfirmModal(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    // e.preventDefault();
    const { value, name } = e.target;
    setProduct({
      ...product,
      [name]: value,
    });

    setErorrs({ ...erorrs, [name]: "" });
  };
  const handleEditChange = (e: ChangeEvent<HTMLInputElement>) => {
    // e.preventDefault();
    const { value, name } = e.target;
    setProductToEdit({
      ...productToEdit,
      [name]: value,
    });

    console.log(products);
    setErorrs({ ...erorrs, [name]: "" });
  };

  const submitHandeler = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const { title, description, price, imageURL } = product;

    const errors = productValidation({
      title,
      description,
      price,
      imageURL,
      colors: tempColor,
    });

    console.log(errors);

    // check for errors
    const hasErrorMsg =
      Object.values(errors).some((value) => value === "") &&
      Object.values(errors).every((value) => value === "");

    console.log(hasErrorMsg);
    if (!hasErrorMsg) {
      setErorrs(errors);
      return;
    }

    console.log("send data to backend");

    // const [counter, setCounter] = useState(1);

    // setProducts((prev) => [
    //   { ...product, id: counter, colors: tempColor },
    //   ...prev,
    // ]);
    // setCounter((prev) => prev + 1);

    setProducts((prev) => [
      { ...product, id: uuid(), colors: tempColor },
      ...prev,
    ]);
    setTempColor([]);
    setProduct(defaultProductObject);
    close();

    // console.log({ ...product, id: uuid(), colors: tempColor });
  };
  const submitEditHandeler = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const { title, description, price, imageURL, colors } = productToEdit;

    const errors = productValidation({
      title,
      description,
      price,
      imageURL,
      colors,
    });

    console.log(productToEdit);

    // check for errors
    const hasErrorMsg =
      Object.values(errors).some((value) => value === "") &&
      Object.values(errors).every((value) => value === "");

    console.log(hasErrorMsg);
    if (!hasErrorMsg) {
      setErorrs(errors);
      return;
    }

    console.log("send data to backend");

    // const [counter, setCounter] = useState(1);

    // setProducts((prev) => [
    //   { ...product, id: counter, colors: tempColor },
    //   ...prev,
    // ]);
    // setCounter((prev) => prev + 1);

    // setProducts((prev) => [
    //   { ...product, id: uuid(), colors: tempColor },
    //   ...prev,
    // ]);

    const updatedProducts = [...products];
    updatedProducts[productToEditIndex] = {
      ...productToEdit,
      colors: tempColor.concat(productToEdit.colors),
    };
    setProducts(updatedProducts);

    setTempColor([]);
    setProductToEdit(defaultProductObject);
    closeEdiModal();

    // console.log({ ...product, id: uuid(), colors: tempColor });
  };

  const onCancel = () => {
    console.log("cancel");
    setProduct(defaultProductObject);
    close();
    closeEdiModal();
    closeConfirmModal();
  };

  const removeProductHandler = () => {
    const filtered = products.filter(
      (_, index) => index !== productToEditIndex,
    );
    setProducts(filtered);
    closeConfirmModal();
    toast.success("Product has been deleted successfully!", {
      duration: 4000,
      position: "top-center",
      style: {
        backgroundColor: "black",
        color: "white",
        width: "fit-content",
      },
    });
  };

  // render
  const renderProductList = products.map((product, index) => (
    <>
      <ProdcutCard
        key={product.id}
        product={product}
        setProductToEdit={setProductToEdit}
        openEditModal={openEditModal}
        setproductToEditIndex={setproductToEditIndex}
        index={index}
        openConfirmModal={openConfirmModal}
      ></ProdcutCard>
    </>
  ));
  // console.log(renderProductList);

  const formInputsListForm = formInputsList.map((input) => (
    <div className="flex flex-col" key={input.id}>
      <label htmlFor={input.id}>{input.label}</label>
      <Input
        id={input.id}
        name={input.name}
        onChange={handleChange}
        value={product[input.name]}
      ></Input>
      <ErrorMessage msg={erorrs[input.name]}></ErrorMessage>
    </div>
  ));

  // render circle color

  const renderProductColors = colors.map((color) => (
    <CircleColor
      key={color}
      color={color}
      onClick={() => {
        if (tempColor.includes(color)) {
          setTempColor((prev) => prev.filter((item) => item !== color));
          return;
        }
        if (productToEdit.colors.includes(color)) {
          setTempColor((prev) => prev.filter((item) => item !== color));
          return;
        }
        setTempColor((prev) => [...prev, color]);
        setErorrs({ ...erorrs, colors: "" });
      }}
    />
  ));
  // console.log(renderProductColors);

  // render edit product modal

  const renderPrductEditWithErroeMsg = (
    id: string,
    label: string,
    name: ProductNameTypes,
  ) => {
    return (
      <div className="flex flex-col">
        <label htmlFor={id}>{label}</label>
        <Input
          id={id}
          name={name}
          onChange={handleEditChange}
          value={productToEdit[name]}
        ></Input>
        <ErrorMessage msg={erorrs[name]}></ErrorMessage>
      </div>
    );
  };

  return (
    <main className="container mx-auto ">
      <Button
        onClick={open}
        className="bg-indigo-700 hover:bg-indigo-800 mt-5 mx-auto block lg:w-80 md:w-80 sm:w-80 xs-80 border-0 rounded-md font-medium text-white py-3 px-6 text-center"
      >
        Build Product
      </Button>

      <div className="bg-blue-50 p-2 grid sm:grid-cols-1 lg:grid-cols-3 md:grid-cols-2 xl:grid-cols-4 md:gap-5  gap-2 m-5 rounded-md">
        {renderProductList}
      </div>
      {/*  add  prodcut modal */}
      <Modal isOpen={isOpen} close={close} title="ADD A NEW PRODUCT">
        <form className="space-x-3" onSubmit={submitHandeler}>
          {formInputsListForm}
          <Select
            selected={product.category}
            setSelected={(value) =>
              setProduct({ ...product, category: value })
            }
          />
          <div className="flex items-center space-x-1 flex-wrap my-4">
            {renderProductColors}
          </div>
          <ErrorMessage msg={erorrs.colors} />
          <div className="flex items-center space-x-1 flex-wrap my-4">
            {tempColor.map((color) => (
              <span
                key={color}
                style={{ backgroundColor: color }}
                className="p-2 mr-1 m-0.5 text-sm text-white rounded-md "
              >
                {color}
              </span>
            ))}
          </div>
          <div className="flex items-center space-x-3">
            <Button className="bg-indigo-700 hover:bg-indigo-800">
              Submit
            </Button>
            <Button
              className="bg-[#7a7677] hover:bg-gray-600"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
      {/*  edit  prodcut modal */}
      <Modal
        isOpen={isOpenEditModal}
        close={closeEdiModal}
        title="EDIT THIS PRODUCT"
      >
        <form className="space-x-3" onSubmit={submitEditHandeler}>
          {renderPrductEditWithErroeMsg("title", "product title", "title")}
          {renderPrductEditWithErroeMsg(
            "description",
            "product description",
            "description",
          )}
          {renderPrductEditWithErroeMsg(
            "imageURL",
            "product imageURL",
            "imageURL",
          )}
          {renderPrductEditWithErroeMsg("price", "product price", "price")}

          {/* {formInputsListForm} */}
          <Select
            selected={productToEdit.category}
            setSelected={(value) =>
              setProductToEdit({ ...productToEdit, category: value })
            }
          />
          <div className="flex items-center space-x-1 flex-wrap my-4">
            {renderProductColors}
          </div>
          <ErrorMessage msg={erorrs.colors} />
          <div className="flex items-center space-x-1 flex-wrap my-4">
            {tempColor.concat(productToEdit.colors).map((color) => (
              <span
                key={color}
                style={{ backgroundColor: color }}
                className="p-2 mr-1 m-0.5 text-sm text-white rounded-md "
              >
                {color}
              </span>
            ))}
          </div>
          <div className="flex items-center space-x-3">
            <Button className="bg-indigo-700 hover:bg-indigo-800">
              Submit
            </Button>
            <Button
              className="bg-[#7a7677] hover:bg-gray-600"
              onClick={onCancel}
              
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={isOpenConfirmModal}
        close={closeConfirmModal}
        remove={removeProductHandler}
      />
      <Toaster />
    </main>
  );
};

export default App;
