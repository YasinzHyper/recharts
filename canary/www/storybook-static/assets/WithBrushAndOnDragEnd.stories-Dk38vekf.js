import{R as t}from"./iframe-DL2MRCI4.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BC0fekDe.js";import{B as p}from"./BarChart-B2E_8gzn.js";import{X as l}from"./XAxis-CXstC-jj.js";import{Y as h}from"./YAxis-DIYE4ZyH.js";import{B as x}from"./Brush-D1ipzHih.js";import{B as c}from"./Bar-DyTI5Eyt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DenRjzVr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BxSfNcYK.js";import"./index-DTYzIdTr.js";import"./index-C4H958k-.js";import"./RechartsWrapper-C9WLwCQb.js";import"./axisSelectors-Cf09jcmP.js";import"./viewport-wigjqNth.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCDuVP8q.js";import"./index-DK2P2GBZ.js";import"./renderedTicksSlice-Cg0rNwzM.js";import"./index-DFRakvMR.js";import"./fillDefinitions-DIw-10sF.js";import"./CartesianChart-DBMdzCIq.js";import"./chartDataContext-j7BMbUVb.js";import"./CategoricalChart-BLkNCqs-.js";import"./CartesianAxis-B_H1cWdF.js";import"./tags-1ets24TJ.js";import"./Layer-CAZvTeG2.js";import"./Text-CoNjQ-7Y.js";import"./ZIndexLayer-B0_8wlw-.js";import"./Label-CSjOKUxK.js";import"./types-Bv57LQRv.js";import"./getTicks-BPpjzv1w.js";import"./zoomAnimationRegistry-Go8dlmx2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Du6sDaJ3.js";import"./Rectangle-Apc0UWGX.js";import"./useAnimationId-Bb3kcev8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BBDGVX18.js";import"./tooltipContext-BK0XcYZm.js";import"./ErrorBarContext-v9mD_zaq.js";import"./activeRowSelectors-DybiouiB.js";import"./activeStyles-Bmm2OP29.js";import"./SetGraphicalItem-BBIy7E0H.js";import"./getZIndexFromUnknown-D_lzX5xw.js";import"./useEffectiveDataKey-reTbFy5Z.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
