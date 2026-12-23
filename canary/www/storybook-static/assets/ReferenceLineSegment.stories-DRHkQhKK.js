import{R as e}from"./iframe-BADTjrO6.js";import{R as i}from"./zIndexSlice-CPiOKq-N.js";import{C as n}from"./ComposedChart-DWOSokch.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CSBlPQG9.js";import{X as s}from"./XAxis-Ug1Gu1Tv.js";import{Y as c}from"./YAxis-Bclia50e.js";import{L as d}from"./Line-ng0SjHdB.js";import{R as g}from"./ReferenceLine-7BFs-xBU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZc5HTAf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DMJoMsxW.js";import"./index-srnElMDp.js";import"./index-BtcxZCjZ.js";import"./RechartsWrapper-CUxzR_sj.js";import"./axisSelectors-CHkkIZOV.js";import"./polarAxisSelectors-CkiknROv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-cyC5eL7a.js";import"./index-CuApq7Ie.js";import"./renderedTicksSlice-BPYiHfbF.js";import"./index-CuV2IPFj.js";import"./fillDefinitions-Cg5HP0hC.js";import"./CartesianChart-BZyso7NK.js";import"./chartDataContext-C4BN1yTi.js";import"./CategoricalChart-DUys6FP2.js";import"./CartesianAxis-BF_ypdtr.js";import"./tags-1ets24TJ.js";import"./Layer-nlwBpTGL.js";import"./Text-BeWcyGST.js";import"./ZIndexLayer-cuZCKxvW.js";import"./Label-Doa3Qv7i.js";import"./types-wbeP-xPP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-B9LHL5b-.js";import"./dataEntryStyles-Czv8DSI7.js";import"./Curve-D8RPEYbs.js";import"./step-G8-NEw4c.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BTKXb1ri.js";import"./ActivePoints-LeSq6k1P.js";import"./Dot-BFO-TbN_.js";import"./Symbols-BsFJgbfv.js";import"./symbol-DtF1zCez.js";import"./activeStyles-B9yLvQHp.js";import"./ErrorBarContext-xX7-RXTH.js";import"./SetGraphicalItem-mSQI8vKo.js";import"./ActiveShapeUtils-dFdpjbvn.js";import"./useEffectiveDataKey-DcO0K8xH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
