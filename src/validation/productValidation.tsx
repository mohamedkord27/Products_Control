export const productValidation = (product: {
  title: string;
  description: string;
  price: string;
  imageURL: string;
  colors: string[];
}) => {
  const errors: {
    title: string;
    description: string;
    price: string;
    imageURL: string;
    colors: string;
  } = {
    title: "",
    description: "",
    price: "",
    imageURL: "",
    colors: "",
  };

  if (
    !product.title.trim() ||
    product.title.length < 10 ||
    product.title.length > 100
  ) {
    errors.title = "Title must be between 10 and 100 characters.";
  }
  if (
    !product.description.trim() ||
    product.description.length < 10 ||
    product.description.length < 100
  ) {
    errors.description = "Description must be between 10 and 100 characters.";
  }
  const validUrlPattern =
    /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[\w-./?%&=]*)?$/i;

  if (!product.imageURL.trim() || !validUrlPattern) {
    errors.imageURL = "Image URL must be a valid URL.";
  }
  if (!product.price.trim() || isNaN(Number(product.price))) {
    errors.price = "Price must be a valid number.";
  }
  if (product.colors.length === 0) {
    errors.colors = "Please select at least one color.";
  }

  return errors;
};
