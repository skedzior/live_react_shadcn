import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export function LogList({ pushEvent, handleEvent }) {
  const [items, setItems] = useState([]);
  const [showItems, setShowItems] = useState(true);
  const [body, setBody] = useState("");

  const addItem = (e) => {
    e.preventDefault();
    pushEvent("add_item", { body });
    setBody("");
  };

  const resetItems = () => setItems([]);

  useEffect(() => {
    handleEvent("new_item", (item) => {
      setItems((prevItems) => [item, ...prevItems]);
    });
  }, []);

  return (
    <div className="flex flex-col space-y-3">
      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={showItems}
          className="rounded border-input"
          onChange={() => setShowItems(!showItems)}
        />
        <span className="text-sm font-medium">show list</span>
      </label>

      <div className="flex space-x-2">
        <form className="flex space-x-2" onSubmit={addItem}>
          <Input
            type="text"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter item..."
            className="w-48"
          />
          <Button type="submit">Add item</Button>
        </form>
        <Button variant="outline" onClick={resetItems}>
          Reset items
        </Button>
      </div>

      <div className="relative flex flex-col min-h-[400px] overflow-hidden">
        {showItems && (
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, originY: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 350, damping: 40 }}
                layout
              >
                <div className="min-h-fit py-2">
                  <span className="text-muted-foreground">{item.id}:</span>{" "}
                  {item.body}
                </div>
                <Separator />
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
