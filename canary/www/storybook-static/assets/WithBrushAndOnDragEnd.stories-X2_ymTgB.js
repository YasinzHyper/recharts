import{R as t}from"./iframe-CjJvU47v.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-2xiPimMt.js";import{B as p}from"./BarChart-D88O3s9q.js";import{X as l}from"./XAxis-DWRlHZ97.js";import{Y as h}from"./YAxis-B0ocN2TH.js";import{B as x}from"./Brush-DIW2G0kc.js";import{B as c}from"./Bar-CtV9T0ZN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./RechartsWrapper-ChXKQFoS.js";import"./axisSelectors-Cp__Wzs4.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./Label-COFh-XYn.js";import"./types-CPm3eBXZ.js";import"./getTicks-CPkAROQ1.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C3K48y4f.js";import"./Rectangle--1ejr8mR.js";import"./useAnimationId-D7yx4k1v.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./tooltipContext-BnGHKxdA.js";import"./ErrorBarContext-E5N_CyOS.js";import"./activeRowSelectors-3a4ypSnz.js";import"./activeStyles-HFcTHuUE.js";import"./SetGraphicalItem-C2toU33M.js";import"./getZIndexFromUnknown-B5bXe5GG.js";import"./useEffectiveDataKey-D60xzewK.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
