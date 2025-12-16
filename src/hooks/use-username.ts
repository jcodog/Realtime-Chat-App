import { ANIMALS, PREFIX, STORAGE_KEY } from "@/constants/username";
import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const prefix = PREFIX[Math.floor(Math.random() * PREFIX.length)];

  return `${prefix}-${word}-${nanoid(5)}`;
};

export const useUsername = () => {
  const [username, setUsername] = useState<string | undefined>();

  useEffect(() => {
    const main = () => {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setUsername(stored);
        return;
      }

      const generated = generateUsername();
      localStorage.setItem(STORAGE_KEY, generated);
      setUsername(generated);
      return;
    };

    main();
  }, []);

  return { username };
};
