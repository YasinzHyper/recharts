import{R as t}from"./iframe-BADTjrO6.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CPiOKq-N.js";import{B as p}from"./BarChart-CpOZkZyg.js";import{X as l}from"./XAxis-Ug1Gu1Tv.js";import{Y as h}from"./YAxis-Bclia50e.js";import{B as x}from"./Brush-BlLytANC.js";import{B as c}from"./Bar-CM2P9DEl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZc5HTAf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DMJoMsxW.js";import"./index-srnElMDp.js";import"./index-BtcxZCjZ.js";import"./RechartsWrapper-CUxzR_sj.js";import"./axisSelectors-CHkkIZOV.js";import"./polarAxisSelectors-CkiknROv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-cyC5eL7a.js";import"./index-CuApq7Ie.js";import"./renderedTicksSlice-BPYiHfbF.js";import"./index-CuV2IPFj.js";import"./fillDefinitions-Cg5HP0hC.js";import"./CartesianChart-BZyso7NK.js";import"./chartDataContext-C4BN1yTi.js";import"./CategoricalChart-DUys6FP2.js";import"./CartesianAxis-BF_ypdtr.js";import"./tags-1ets24TJ.js";import"./Layer-nlwBpTGL.js";import"./Text-BeWcyGST.js";import"./ZIndexLayer-cuZCKxvW.js";import"./Label-Doa3Qv7i.js";import"./types-wbeP-xPP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Czv8DSI7.js";import"./Rectangle-C9Lo8aMc.js";import"./useAnimationId-BTKXb1ri.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-dFdpjbvn.js";import"./tooltipContext-CM9Ff3dn.js";import"./ErrorBarContext-xX7-RXTH.js";import"./activeStyles-B9yLvQHp.js";import"./SetGraphicalItem-mSQI8vKo.js";import"./getZIndexFromUnknown-DWZplfnN.js";import"./useEffectiveDataKey-DcO0K8xH.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
