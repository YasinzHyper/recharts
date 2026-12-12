import{R as e}from"./iframe-CcEePqSu.js";import{R as i}from"./zIndexSlice-C_VyNKnN.js";import{C as n}from"./ComposedChart-CL8erpEq.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-5veKluJo.js";import{X as s}from"./XAxis-rRwyNQ8k.js";import{Y as c}from"./YAxis-CRh5SOhM.js";import{L as d}from"./Line-D9EMeGmR.js";import{R as g}from"./ReferenceLine-Cx5AV5_F.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COkVuhRE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B2RNezjQ.js";import"./index-AuIt7XIe.js";import"./index-Ba1c99Yz.js";import"./RechartsWrapper-C2szdA75.js";import"./axisSelectors-WKPhvu9q.js";import"./polarAxisSelectors-jJ0ntdA2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sXFhK9tK.js";import"./index-CNpne7Tv.js";import"./renderedTicksSlice-VcgoBlkJ.js";import"./index-COuUats9.js";import"./fillDefinitions-BWz_jbDo.js";import"./CartesianChart-Dmso4iTL.js";import"./chartDataContext-D8I0Tk-b.js";import"./CategoricalChart-BQ-hdDnw.js";import"./CartesianAxis-CX90X9l2.js";import"./tags-1ets24TJ.js";import"./Layer-BigZplfN.js";import"./Text-BjZ7LmdH.js";import"./ZIndexLayer-G45q-AMU.js";import"./Label-BZlam6tx.js";import"./types-CgWUSjcX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C6L9i0yP.js";import"./Curve-C2A1lTYK.js";import"./step-DEGkgwe2.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C_ZrBJD8.js";import"./dataEntryStyles-B5E4zvyw.js";import"./ActivePoints-DbH3Rica.js";import"./Dot-DOSUnbT6.js";import"./activeStyles-BKTY356W.js";import"./Symbols-D3qmmJ5p.js";import"./symbol-DB4szznS.js";import"./ErrorBarContext-Bi8E75tF.js";import"./SetGraphicalItem-BdRXsTk4.js";import"./ActiveShapeUtils-BAZzAa_Y.js";import"./useEffectiveDataKey-DZ7371m0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
