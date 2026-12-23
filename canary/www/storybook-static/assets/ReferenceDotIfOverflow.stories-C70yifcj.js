import{R as e}from"./iframe-BADTjrO6.js";import{R as m}from"./zIndexSlice-CPiOKq-N.js";import{C as s}from"./ComposedChart-DWOSokch.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CSBlPQG9.js";import{X as f}from"./XAxis-Ug1Gu1Tv.js";import{Y as l}from"./YAxis-Bclia50e.js";import{R as d}from"./ReferenceDot-svQIuErC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZc5HTAf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DMJoMsxW.js";import"./index-srnElMDp.js";import"./index-BtcxZCjZ.js";import"./RechartsWrapper-CUxzR_sj.js";import"./axisSelectors-CHkkIZOV.js";import"./polarAxisSelectors-CkiknROv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-cyC5eL7a.js";import"./index-CuApq7Ie.js";import"./renderedTicksSlice-BPYiHfbF.js";import"./index-CuV2IPFj.js";import"./fillDefinitions-Cg5HP0hC.js";import"./CartesianChart-BZyso7NK.js";import"./chartDataContext-C4BN1yTi.js";import"./CategoricalChart-DUys6FP2.js";import"./CartesianAxis-BF_ypdtr.js";import"./tags-1ets24TJ.js";import"./Layer-nlwBpTGL.js";import"./Text-BeWcyGST.js";import"./ZIndexLayer-cuZCKxvW.js";import"./Label-Doa3Qv7i.js";import"./types-wbeP-xPP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BFO-TbN_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
