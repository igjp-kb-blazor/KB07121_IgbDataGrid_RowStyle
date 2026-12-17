function onColumnDataBound(column, args) {
    if (args.rowObject.ProductName == "Item1") {
        args.cellInfo.textColor = "blue";
    }
    else {
        args.cellInfo.textColor = '#181d1f';
    }
    if (args.rowObject.ProductName == "Item2") {
        args.cellInfo.background = "green";
    }
    else {
        args.cellInfo.background = 'white';
    }
}
igRegisterScript("onColumnDataBound", onColumnDataBound, false);

