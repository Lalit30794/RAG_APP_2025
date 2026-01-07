export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.info('Error occurred:', statusCode);

  switch (statusCode) {
    case 400:
      res.status(400).json({ message: 'Validation Error', stackTrace: err.stack });
      break;
    case 404:
      res.status(404).json({ message: 'Not Found', stackTrace: err.stack });
      break;
    case 500:
      res.status(500).json({ message: 'Internal Server Error', stackTrace: err.stack });
      break;
    case 403:
      res.status(403).json({ message: 'Forbidden', stackTrace: err.stack });
      break;
    case 401:
      res.status(401).json({ message: 'Unauthorized', stackTrace: err.stack });
      break;
    default:
      res.status(500).json({ message: 'Internal Server Error', stackTrace: err.stack });
  }
};

export default errorHandler;

