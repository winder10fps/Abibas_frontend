import { getProductById, type Product } from "@/entities/product";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";

export const useProduct = (id?: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const fetchProduct = async () => {
      if (!id) {
        setIsLoading(false);
        setIsNotFound(true);
        return;
      }

      setIsLoading(true);
      setIsNotFound(false);

      try {
        const response = await getProductById(id);
        if (!isCancelled) {
          setProduct(response);
        }
      } catch (error) {
        if (!isCancelled
          && isAxiosError(error)
          && error.response?.status === 404
        ) {
          setIsNotFound(true);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isCancelled = true;
    };
  }, [id]);


  return { product, isLoading, isNotFound };
};
