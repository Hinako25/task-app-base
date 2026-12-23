// import { isValueExpired } from "next/dist/client/components/segment-cache/cache-map";
// import { useForm } from "react-hook-form";
// import * as z from "zod";


// type FormValues = {
//   email: string
// }

//   const UserSchema = z.object({
//       passwordCheck: z.any()
//           .(3,"パスワードがあっていません。もう一度入力してください"),
// });
 
// // ② スキーマから型を生成
// type IFormInput = z.infer<typeof UserSchema>


// // ④ 入力検証に成功した場合の処理
//   const handleSubmit: <IFormInput> = (data) => {
//       console.log(data);
//   };

// export default function App() {
//  const {
//         register,
//         handleSubmit,
//         formState: { errors },
//     } = useForm<IFormInput>({
//         resolver: zodResolver(UserSchema),
//     });

//   return (
//     <form
//       handleSubmit={handleSubmit((data) => {
//         console.log(data);
//       })}
//     >
//       <input
//         {...register("name", {
//           required: "Name is required",
//           minLength: { value: 2, message: "Min length is 2" },
//         })}
//       />
//       <p>{errors.name?.message}</p>

//       <input
//         type="name"
//         {...register("email", {
//           required: "メールは必須です。",
//           validate:(value) =>{
//             if (! /^\S+@\S+\.\S+$/.test(value)) {
//               return "メールの入力値に'@'や'.com'がありません";
//             }
//             return true;
//           }
//           },
//         )}
//       />
//       <p>{typeof errors.email?.message === "string" ? errors.email.message : ""}</p>

//       <input
//         type="password"
//         {...register("password", {
//           required: "パスワードは必須です。",
//           validate: (value) => {
//             if (value.length < 8) {
//               return "パスワードの長さは8文字以上である必要があります。";
//             }
//             if (!/^[a-zA-Z0-9]+$/.test(value)) {
//               return "半角英数字以外の文字が含まれています。";
//             }
//             if (!/[A-Z]/.test(value)) {
//               return "大文字の英字が含まれていません。";
//             }
//             if (!/[a-z]/.test(value)) {
//               return "小文字の英字が含まれていません。";
//             }
//             if (!/[0-9]/.test(value)) {
//               return "数字が含まれていません。";
//             }
//             return true;
//           },
//         })}
//       />
//       <p>{typeof errors.password?.message === "string" ? errors.password.message : ""}</p>

//       <input
//         type="passwordCheck"
//         {...register("passwordChecker", {
//           required:"パスワードを合わせてください"
//           valueAsNumber: true,
//         })}
//       />
//       <p>{errors.passwordChecker?.message}</p>

//       <button type="submit">ログイン</button>
//     </form>
//   );
// }
