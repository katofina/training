import type { RowComponentProps } from "react-window";

export type DataItem = {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
};


export type LikeItem = {
  id: string;
  liked: boolean;
};

export type ItemWithLike = DataItem & LikeItem;

export type ExtendedRowComponentProps = {
  data: ItemWithLike[];
  handleClick: (id: string) => void;
} & RowComponentProps;