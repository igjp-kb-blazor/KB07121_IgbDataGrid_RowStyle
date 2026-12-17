# Blazor – DataGrid の任意の行の背景色・文字色を変更する

Ignite UI for Blazor の旧データグリッド IgbDataGrid (`DataGrid` タグ) で、セルの値に応じて行の背景色と文字色を変えるサンプルです。
各列の `DataBoundScript` に JavaScript の関数を指定すると、セルの描画のたびにその関数が呼ばれます。
この関数で `ProductName` が "Item1" の行の文字色を blue に、"Item2" の行の背景色を green に設定しています。
IgbDataGrid は非推奨のコントロールで、このサンプルは作成時点の版のまま保存してあります。

詳しい解説は、KB 記事「[Blazor – DataGridの任意の行の背景色・文字色を変更する](https://kb.jp.infragistics.com/?p=7121)」を参照してください。

## ポイント

- [BlazorApp/Pages/Index.razor](BlazorApp/Pages/Index.razor): 各列に `DataBoundScript="onColumnDataBound"` を指定した `DataGrid` と、100 件のデータを作る処理があります。
- [BlazorApp/wwwroot/JavaScript1.js](BlazorApp/wwwroot/JavaScript1.js): `onColumnDataBound` 関数で、`args.rowObject.ProductName` の値によって `args.cellInfo` の `textColor` と `background` を切り替え、`igRegisterScript` で登録しています。
- [BlazorApp/Pages/_Host.cshtml](BlazorApp/Pages/_Host.cshtml): `JavaScript1.js` を読み込んでいます。

## 実行方法

Visual Studio でソリューション `BlazorApp.sln` を開いて実行してください。
Blazor Server アプリで、ターゲットフレームワークは net5.0、NuGet パッケージ `IgniteUI.Blazor` 21.1.77 を使います。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
