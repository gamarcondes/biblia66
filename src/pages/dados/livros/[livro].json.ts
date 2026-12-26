// Texto de um livro só, para o caderno não precisar baixar a Bíblia inteira.
import { BOOKS, chapterText, type Book } from "../../../data/books";
export const getStaticPaths = () => BOOKS.map((b) => ({ params: { livro: b.slug }, props: { book: b } }));
export const GET = ({ props }: { props: { book: Book } }) =>
  new Response(JSON.stringify(Array.from({ length: props.book.chapters }, (_, i) => chapterText(props.book, i + 1))), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
