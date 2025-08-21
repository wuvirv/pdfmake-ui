// declare module "useCanvasStore" {
//   import { Ref } from "vue";
//   export interface PageConfig {
//     size: string;
//     [key: string]: any;
//   }
//   export function useCanvasStore(): {
//     page: Ref<PageConfig>;
//     [key: string]: any;
//   };
// }

import { Ref } from "vue";

interface PageConfig {
    size: string;
    [key: string]: any;
  }
declare function useCanvasStore(): {
    page: Ref<PageConfig>;
    [key: string]: any;
};