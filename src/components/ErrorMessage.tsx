interface IProps {
  msg?: string;
}

const ErrorMessage = ({ msg }: IProps) => {
  return msg ? <span className="text-red-500 text-sm mt-1">{msg}</span> : null;
};

export default ErrorMessage;
