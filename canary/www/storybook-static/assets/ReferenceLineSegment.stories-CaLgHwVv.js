import{R as e}from"./iframe-BOWF0YJd.js";import{R as i}from"./zIndexSlice-y3g5f3kP.js";import{C as n}from"./ComposedChart-DmedlcRN.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bqi5wV_g.js";import{X as s}from"./XAxis-CBxXntdJ.js";import{Y as c}from"./YAxis-D7DkaRO6.js";import{L as d}from"./Line-igghPH96.js";import{R as g}from"./ReferenceLine-BPxfMJQr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./RechartsWrapper-6OaautvT.js";import"./axisSelectors-BgnBlLNO.js";import"./polarAxisSelectors-BX4sx54e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./CartesianAxis-BTNmCJ1E.js";import"./tags-1ets24TJ.js";import"./Layer-LnomMGR9.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./Label-tS2MBVpr.js";import"./types-CEgTdpw8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-CBX_XT7e.js";import"./dataEntryStyles-HikRwyqg.js";import"./Curve-tuA8FQs9.js";import"./step-Cdc-Nq6U.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C9Ks0zT5.js";import"./ActivePoints-Ddpggc0-.js";import"./Dot-bLyAdmST.js";import"./Symbols-w2TJPALi.js";import"./symbol-bp7fGYh9.js";import"./activeStyles-DXXivFru.js";import"./ErrorBarContext-DkftwZ5q.js";import"./SetGraphicalItem-BuyJadcn.js";import"./ActiveShapeUtils-DyrHiXed.js";import"./useEffectiveDataKey-H6PRqwre.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
