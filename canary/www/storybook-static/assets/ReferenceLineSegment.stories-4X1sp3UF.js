import{R as e}from"./iframe-CJUrZ_AS.js";import{R as i}from"./zIndexSlice-DapLkUlh.js";import{C as n}from"./ComposedChart-DyBZ6STi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DGlw6Vg4.js";import{X as s}from"./XAxis-CBrGbJFr.js";import{Y as c}from"./YAxis-B1o92mdj.js";import{L as d}from"./Line-CeHjy0dc.js";import{R as g}from"./ReferenceLine-D_UH0a7i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bnn7lS7Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B_XmAwBu.js";import"./index-CQN1AuWu.js";import"./index-Bb6SfdH8.js";import"./RechartsWrapper-D2Ytsesk.js";import"./axisSelectors-Gm3k7wP2.js";import"./polarAxisSelectors-Byw8v3FN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DtB3nTpZ.js";import"./index-D8BuFEFa.js";import"./renderedTicksSlice-GynorgPN.js";import"./index-Doyi1zkt.js";import"./fillDefinitions-Bjx9Sk88.js";import"./CartesianChart-BQnIDakD.js";import"./chartDataContext-DRYP26Gd.js";import"./CategoricalChart-BVYymppw.js";import"./CartesianAxis-CtZAy6Qd.js";import"./tags-1ets24TJ.js";import"./Layer-DC-REsOw.js";import"./Text-DFAU42Eg.js";import"./ZIndexLayer-Drdv0erG.js";import"./Label-Dot1A4od.js";import"./types-x_Gid9jH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DQUg1AMg.js";import"./dataEntryStyles-MxEdJsJh.js";import"./Curve-BushbG_g.js";import"./step-BPO4dQUu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C5p4yHd7.js";import"./ActivePoints-BWBFxFp0.js";import"./Dot-BuDtQFr8.js";import"./Symbols-CpeREEXm.js";import"./symbol-DPmoXa04.js";import"./activeStyles-B-VSuk3X.js";import"./ErrorBarContext-DBMUBjnL.js";import"./SetGraphicalItem-BmkbNHGD.js";import"./ActiveShapeUtils-DAI3ALcw.js";import"./useEffectiveDataKey-BYkaCK75.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
