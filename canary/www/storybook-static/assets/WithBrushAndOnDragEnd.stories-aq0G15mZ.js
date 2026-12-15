import{R as t}from"./iframe-DRbvObjB.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-bDOJXPhk.js";import{B as p}from"./BarChart-Bfi3V5OK.js";import{X as l}from"./XAxis-Bq-j4WF8.js";import{Y as h}from"./YAxis-BCS8br5I.js";import{B as x}from"./Brush-BjxdnZoE.js";import{B as c}from"./Bar-BFW8uEek.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Chna9_Ox.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C27g7jfy.js";import"./index-Bdd3edru.js";import"./index-Dcwx0_sO.js";import"./RechartsWrapper-D_WTvBvc.js";import"./axisSelectors-VEbOygWu.js";import"./polarAxisSelectors-BBDj6Gpt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUSY07Ws.js";import"./index-BKCDDqAu.js";import"./renderedTicksSlice-BJqvgGwh.js";import"./index-uvXw_Xuf.js";import"./fillDefinitions-Qz96PyY4.js";import"./CartesianChart-DFj3LCcH.js";import"./chartDataContext-BF-nZlVC.js";import"./CategoricalChart-Dfg-wQEe.js";import"./CartesianAxis-CUMi7C7H.js";import"./tags-1ets24TJ.js";import"./Layer-C3_kgvWW.js";import"./Text-C5dgdG6d.js";import"./ZIndexLayer-BqqV4vDi.js";import"./Label-DQF_cG0r.js";import"./types-BO7fdMdQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B3sL185S.js";import"./Rectangle-CSPZSn8v.js";import"./useAnimationId-DF-puSff.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C7sUCC_L.js";import"./tooltipContext-CmgsbiKA.js";import"./ErrorBarContext-w2HCYuyZ.js";import"./activeStyles-8fVRN6Tj.js";import"./SetGraphicalItem-PaTb8B2Y.js";import"./getZIndexFromUnknown-SPmkbNyw.js";import"./useEffectiveDataKey-BCpG2ZkJ.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
